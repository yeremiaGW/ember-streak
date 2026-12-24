package app.emberstreak

import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.records.HeartRateRecord
import androidx.health.connect.client.records.Record
import androidx.health.connect.client.records.RestingHeartRateRecord
import androidx.health.connect.client.records.SleepSessionRecord
import androidx.health.connect.client.request.AggregateGroupByDurationRequest
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import java.time.Duration
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import kotlin.reflect.KClass

/**
 * Reads heart rate, sleep and resting heart rate for the web page.
 *
 * It hands over plain readings and works nothing out: which app's data counts, what a night is and
 * what the zones are is decided in the page, so that can change without a new app file.
 */
class HealthReader(private val client: HealthConnectClient) {

    private suspend fun <T : Record> each(type: KClass<T>, range: TimeRangeFilter, use: (T) -> Unit) {
        var token: String? = null
        do {
            val res = client.readRecords(ReadRecordsRequest(recordType = type, timeRangeFilter = range, pageToken = token))
            res.records.forEach(use)
            token = res.pageToken?.takeIf { it.isNotEmpty() }
        } while (token != null)
    }

    /**
     * Every heart rate reading between two moments (milliseconds), one list per app that wrote some:
     * {series: [{source, t: [seconds after the start], v: [beats a minute]}]}, oldest reading first.
     */
    suspend fun heart(from: Long, to: Long): JSObject {
        val by = LinkedHashMap<String, MutableList<LongArray>>()
        // Health Connect goes by where a record starts or ends, and some apps write one record for a whole day.
        // So look a day further on both sides, and keep only the readings that were asked for.
        each(HeartRateRecord::class, TimeRangeFilter.between(Instant.ofEpochMilli(from - DAY), Instant.ofEpochMilli(to + DAY))) { r ->
            val list = by.getOrPut(r.metadata.dataOrigin.packageName) { mutableListOf() }
            for (s in r.samples) {
                val at = s.time.toEpochMilli()
                if (at in from..to) list.add(longArrayOf((at - from) / 1000, s.beatsPerMinute))
            }
        }
        val series = JSArray()
        for ((source, list) in by) {
            if (list.isEmpty()) continue
            list.sortBy { it[0] }
            // One reading a second for a whole day would be too much to hand over: keep every nth.
            val step = (list.size + MAX_READINGS - 1) / MAX_READINGS
            val t = JSArray()
            val v = JSArray()
            for (i in list.indices step maxOf(1, step)) {
                t.put(list[i][0])
                v.put(list[i][1])
            }
            series.put(JSObject().put("source", source).put("t", t).put("v", v))
        }
        return JSObject().put("series", series)
    }

    /**
     * Sleep that ended on one of these days, naps too: {sessions: [{id, start, end, source, stages: [[type, start, end]]}]}.
     * The types are Health Connect's own (SleepSessionRecord.STAGE_TYPE_…); an app without stages leaves the list empty.
     */
    suspend fun sleep(from: LocalDate, to: LocalDate, zone: ZoneId): JSObject {
        val first = from.atStartOfDay(zone).toInstant()
        val list = JSArray()
        // A night that ends on the first day began on the evening before.
        val range = TimeRangeFilter.between(from.minusDays(1).atTime(12, 0).atZone(zone).toInstant(), to.plusDays(1).atStartOfDay(zone).toInstant())
        each(SleepSessionRecord::class, range) { r ->
            if (r.endTime.isBefore(first)) return@each
            val stages = JSArray()
            for (s in r.stages) stages.put(JSArray().put(s.stage).put(s.startTime.toEpochMilli()).put(s.endTime.toEpochMilli()))
            list.put(
                JSObject()
                    .put("id", r.metadata.id)
                    .put("start", r.startTime.toEpochMilli())
                    .put("end", r.endTime.toEpochMilli())
                    .put("source", r.metadata.dataOrigin.packageName)
                    .put("stages", stages)
            )
        }
        return JSObject().put("sessions", list)
    }

    /**
     * Resting heart rate, as far as the phone knows it:
     * rest: what the watch's app wrote itself, [time, beats a minute, source];
     * half: the average of every half hour with readings, [start, beats a minute, readings], where the page finds the calmest one of a night.
     */
    suspend fun rest(from: LocalDate, to: LocalDate, zone: ZoneId, own: Boolean, heart: Boolean): JSObject {
        val rest = JSArray()
        val half = JSArray()
        val end = to.plusDays(1).atStartOfDay(zone).toInstant()
        if (own) each(RestingHeartRateRecord::class, TimeRangeFilter.between(from.atStartOfDay(zone).toInstant(), end)) { r ->
            rest.put(JSArray().put(r.time.toEpochMilli()).put(r.beatsPerMinute).put(r.metadata.dataOrigin.packageName))
        }
        if (heart) {
            val res = client.aggregateGroupByDuration(
                AggregateGroupByDurationRequest(
                    metrics = setOf(HeartRateRecord.BPM_AVG, HeartRateRecord.MEASUREMENTS_COUNT),
                    timeRangeFilter = TimeRangeFilter.between(from.minusDays(1).atTime(18, 0).atZone(zone).toInstant(), end),
                    timeRangeSlicer = Duration.ofMinutes(30),
                )
            )
            for (b in res) {
                val bpm = b.result[HeartRateRecord.BPM_AVG] ?: continue
                half.put(JSArray().put(b.startTime.toEpochMilli()).put(bpm).put(b.result[HeartRateRecord.MEASUREMENTS_COUNT] ?: 0L))
            }
        }
        return JSObject().put("rest", rest).put("half", half)
    }

    companion object {
        private const val DAY = 24 * 3600_000L

        /** About one reading every five seconds for a whole day. */
        const val MAX_READINGS = 18_000
    }
}
