package app.emberstreak

import androidx.health.connect.client.aggregate.AggregationResultGroupedByDuration
import androidx.health.connect.client.records.HeartRateRecord
import androidx.health.connect.client.records.Record
import androidx.health.connect.client.records.RestingHeartRateRecord
import androidx.health.connect.client.records.SleepSessionRecord
import androidx.health.connect.client.records.SleepSessionRecord.Companion.STAGE_TYPE_DEEP
import androidx.health.connect.client.records.SleepSessionRecord.Companion.STAGE_TYPE_LIGHT
import androidx.health.connect.client.records.metadata.DataOrigin
import androidx.health.connect.client.records.metadata.Device
import androidx.health.connect.client.records.metadata.Metadata
import androidx.health.connect.client.testing.AggregationResult
import androidx.health.connect.client.testing.FakeHealthConnectClient
import androidx.health.connect.client.testing.stubs.stub
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.ZoneOffset
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

/** Heart rate, sleep and resting heart rate, read from a stand-in for Health Connect. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class HealthReaderTest {
    private val zone = ZoneId.of("Asia/Jakarta")
    private val off = ZoneOffset.ofHours(7)
    private val watch = "com.xiaomi.wearable"
    private val fake = FakeHealthConnectClient()
    private fun at(day: Int, hour: Int, min: Int = 0, sec: Int = 0): Instant = LocalDate.of(2026, 12, day).atTime(hour, min, sec).atZone(zone).toInstant()

    private fun put(from: String, vararg r: Record) = runBlocking {
        // The stand-in writes everything under the name of its own package, so each app gets a turn.
        fake.insertRecords(r.toList())
        Unit
    }

    private fun meta() = Metadata.autoRecorded(Device(type = Device.TYPE_WATCH))
    private fun beats(start: Instant, vararg v: Pair<Long, Long>) = HeartRateRecord(
        start, off, start.plusSeconds(v.last().first + 1), off, v.map { HeartRateRecord.Sample(start.plusSeconds(it.first), it.second) }, meta()
    )

    @Test
    fun aWorkoutGetsItsReadingsInOrder() = runBlocking {
        val go = at(23, 17)
        put(watch, beats(go.plusSeconds(600), 0L to 141L, 60L to 150L), beats(go, 0L to 90L, 60L to 120L), beats(at(23, 20), 0L to 60L))
        val s = HealthReader(fake).heart(go.toEpochMilli(), go.plusSeconds(1800).toEpochMilli()).getJSONArray("series")
        assertEquals("one app wrote them", 1, s.length())
        assertEquals("[0,60,600,660]", s.getJSONObject(0).getJSONArray("t").toString())
        assertEquals("[90,120,141,150]", s.getJSONObject(0).getJSONArray("v").toString())
    }

    @Test
    fun readingsOutsideTheWorkoutStayOut() = runBlocking {
        val go = at(23, 17)
        // One long record that starts before the workout and ends after it.
        put(watch, beats(go.minusSeconds(120), 0L to 70L, 119L to 71L, 120L to 100L, 180L to 130L, 4000L to 72L))
        val s = HealthReader(fake).heart(go.toEpochMilli(), go.plusSeconds(3600).toEpochMilli()).getJSONArray("series").getJSONObject(0)
        assertEquals("[0,60]", s.getJSONArray("t").toString())
        assertEquals("[100,130]", s.getJSONArray("v").toString())
        assertEquals("nothing there: no list", 0, HealthReader(fake).heart(at(22, 9).toEpochMilli(), at(22, 10).toEpochMilli()).getJSONArray("series").length())
    }

    @Test
    fun aFlowOfReadingsIsThinnedOut() = runBlocking {
        val go = at(23, 6)
        for (h in 0 until 10) put(watch, beats(go.plusSeconds(h * 3600L), *Array(3600) { it.toLong() to 100L + h }))
        val s = HealthReader(fake).heart(go.toEpochMilli(), go.plusSeconds(36000).toEpochMilli()).getJSONArray("series").getJSONObject(0)
        val n = s.getJSONArray("t").length()
        assertTrue("$n readings", n in HealthReader.MAX_READINGS / 2..HealthReader.MAX_READINGS)
        assertEquals(n, s.getJSONArray("v").length())
        assertEquals("the end is still there", 109, s.getJSONArray("v").getInt(n - 1))
    }

    @Test
    fun aNightBelongsToTheMorning() = runBlocking {
        val bed = at(22, 23, 12)
        val up = at(23, 6, 48)
        put(
            watch,
            SleepSessionRecord(bed, off, up, off, meta(), stages = listOf(
                SleepSessionRecord.Stage(bed, at(23, 0, 30), STAGE_TYPE_LIGHT),
                SleepSessionRecord.Stage(at(23, 0, 30), at(23, 2), STAGE_TYPE_DEEP),
            )),
            SleepSessionRecord(at(23, 13), off, at(23, 13, 40), off, meta()),
            // The night before ended on the 22nd.
            SleepSessionRecord(at(21, 23), off, at(22, 7), off, meta()),
        )
        val l = HealthReader(fake).sleep(LocalDate.of(2026, 12, 23), LocalDate.of(2026, 12, 23), zone).getJSONArray("sessions")
        assertEquals(listOf(up.toEpochMilli(), at(23, 13, 40).toEpochMilli()), List(l.length()) { l.getJSONObject(it).getLong("end") }.sorted())
        val night = List(l.length()) { l.getJSONObject(it) }.first { it.getLong("end") == up.toEpochMilli() }
        assertEquals(bed.toEpochMilli(), night.getLong("start"))
        assertEquals("[[$STAGE_TYPE_LIGHT,${bed.toEpochMilli()},${at(23, 0, 30).toEpochMilli()}],[$STAGE_TYPE_DEEP,${at(23, 0, 30).toEpochMilli()},${at(23, 2).toEpochMilli()}]]", night.getJSONArray("stages").toString())
        assertEquals("a nap without stages", 0, List(l.length()) { l.getJSONObject(it) }.first { it != night }.getJSONArray("stages").length())
        assertEquals("two days, all three", 3, HealthReader(fake).sleep(LocalDate.of(2026, 12, 22), LocalDate.of(2026, 12, 23), zone).getJSONArray("sessions").length())
    }

    @Test
    fun restingHeartRateComesFromBothPlaces() = runBlocking {
        put(watch, RestingHeartRateRecord(at(23, 7), off, 56, meta()))
        val calm = at(23, 3)
        fake.overrides.aggregateGroupByDuration = stub {
            listOf(
                AggregationResultGroupedByDuration(AggregationResult(metrics = mapOf(HeartRateRecord.BPM_AVG to 58L, HeartRateRecord.MEASUREMENTS_COUNT to 30L)), calm, calm.plusSeconds(1800), off),
                AggregationResultGroupedByDuration(AggregationResult(metrics = emptyMap()), calm.plusSeconds(1800), calm.plusSeconds(3600), off),
            )
        }
        val day = LocalDate.of(2026, 12, 23)
        val r = HealthReader(fake).rest(day, day, zone, own = true, heart = true)
        assertEquals(56, r.getJSONArray("rest").getJSONArray(0).getInt(1))
        assertEquals("half hours without readings are left out", "[[${calm.toEpochMilli()},58,30]]", r.getJSONArray("half").toString())
        val none = HealthReader(fake).rest(day, day, zone, own = false, heart = false)
        assertEquals("only what was allowed", 0, none.getJSONArray("rest").length() + none.getJSONArray("half").length())
    }
}
