package app.emberstreak

import android.content.Intent
import android.net.Uri
import android.os.Build
import androidx.activity.result.ActivityResultLauncher
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.ExerciseSessionRecord
import androidx.health.connect.client.records.HeartRateRecord
import androidx.health.connect.client.records.RestingHeartRateRecord
import androidx.health.connect.client.records.SleepSessionRecord
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.records.WeightRecord
import androidx.health.connect.client.request.AggregateGroupByPeriodRequest
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.time.LocalDate
import java.time.Period
import java.time.ZoneId

/**
 * Reads steps, workouts, heart rate, weight, sleep and resting heart rate from Android Health Connect for the web app.
 * Apps such as Mi Fitness write the watch's data into Health Connect; this plugin only reads.
 */
@CapacitorPlugin(name = "HealthConnect")
class HealthConnectPlugin : Plugin() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private val contract = PermissionController.createRequestPermissionResultContract()
    private val perms = linkedMapOf(
        "steps" to HealthPermission.getReadPermission(StepsRecord::class),
        "exercise" to HealthPermission.getReadPermission(ExerciseSessionRecord::class),
        "heartRate" to HealthPermission.getReadPermission(HeartRateRecord::class),
        "weight" to HealthPermission.getReadPermission(WeightRecord::class),
        "sleep" to HealthPermission.getReadPermission(SleepSessionRecord::class),
        "restingHeartRate" to HealthPermission.getReadPermission(RestingHeartRateRecord::class),
    )

    private fun sdk(): Int = HealthConnectClient.getSdkStatus(context, PROVIDER)
    private fun client(): HealthConnectClient = HealthConnectClient.getOrCreate(context)

    private suspend fun granted(): Set<String> = client().permissionController.getGrantedPermissions()

    private fun names(g: Set<String>): JSArray {
        val a = JSArray()
        perms.forEach { (n, p) -> if (p in g) a.put(n) }
        return a
    }

    private fun fail(call: PluginCall, e: Exception) {
        call.reject(e.message ?: e.javaClass.simpleName, e.javaClass.simpleName)
    }

    /** Parses {from, to} as local dates (YYYY-MM-DD), inclusive. */
    private fun range(call: PluginCall): Pair<LocalDate, LocalDate>? {
        return try {
            val from = LocalDate.parse(call.getString("from"))
            val to = LocalDate.parse(call.getString("to"))
            if (to.isBefore(from)) throw IllegalArgumentException("to is before from")
            Pair(from, to)
        } catch (e: Exception) {
            call.reject("from and to must be dates like 2026-12-19", "BAD_RANGE")
            null
        }
    }

    private fun ready(call: PluginCall): Boolean {
        if (sdk() != HealthConnectClient.SDK_AVAILABLE) {
            call.reject("Health Connect is not available", "UNAVAILABLE")
            return false
        }
        return true
    }

    @PluginMethod
    fun status(call: PluginCall) {
        val s = sdk()
        val r = JSObject()
        r.put("android", Build.VERSION.SDK_INT)
        r.put("watchApp", watchApp() != null)
        r.put(
            "status",
            when (s) {
                HealthConnectClient.SDK_AVAILABLE -> "available"
                HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> "update"
                else -> "unavailable"
            }
        )
        if (s != HealthConnectClient.SDK_AVAILABLE) {
            r.put("granted", JSArray())
            call.resolve(r)
            return
        }
        scope.launch {
            try {
                r.put("granted", names(granted()))
                call.resolve(r)
            } catch (e: Exception) {
                fail(call, e)
            }
        }
    }

    /** Health Connect's own permission request, registered once when the plugin loads. */
    private var launcher: ActivityResultLauncher<Set<String>>? = null
    private var pending: PluginCall? = null

    override fun load() {
        launcher = activity.registerForActivityResult(contract) { _ ->
            val call = pending
            pending = null
            if (call != null) {
                scope.launch {
                    try {
                        val r = JSObject()
                        r.put("granted", names(granted()))
                        call.resolve(r)
                    } catch (e: Exception) {
                        fail(call, e)
                    }
                }
            }
        }
    }

    /** Shows Health Connect's permission screen. */
    @PluginMethod
    fun authorize(call: PluginCall) {
        if (!ready(call)) return
        val l = launcher
        if (l == null) {
            call.reject("The permission screen is not ready", "NOT_READY")
            return
        }
        pending?.reject("Replaced by a newer request", "CANCELLED")
        pending = call
        try {
            l.launch(perms.values.toSet())
        } catch (e: Exception) {
            pending = null
            fail(call, e)
        }
    }

    /** Opens Health Connect's permission page for this app, for when the request screen doesn't show. */
    @PluginMethod
    fun openPermissions(call: PluginCall) {
        val settings = Intent(HealthConnectClient.ACTION_HEALTH_CONNECT_SETTINGS)
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                val own = Intent("android.health.connect.action.MANAGE_HEALTH_PERMISSIONS")
                    .putExtra(Intent.EXTRA_PACKAGE_NAME, context.packageName)
                try {
                    activity.startActivity(own)
                } catch (e: Exception) {
                    activity.startActivity(settings)
                }
            } else {
                activity.startActivity(settings)
            }
            call.resolve()
        } catch (e: Exception) {
            fail(call, e)
        }
    }

    /** The app that brings the watch's data to this phone. Only Mi Fitness is looked for (see the queries in the manifest). */
    private fun watchApp(): Intent? = WATCH_APPS.firstNotNullOfOrNull { context.packageManager.getLaunchIntentForPackage(it) }

    /** Opens Mi Fitness, so the watch can hand over its newest data or get a new watch face. */
    @PluginMethod
    fun openWatchApp(call: PluginCall) {
        val app = watchApp()
        if (app == null) {
            call.reject("Mi Fitness isn't on this phone", "MISSING")
            return
        }
        try {
            activity.startActivity(app)
            call.resolve()
        } catch (e: Exception) {
            fail(call, e)
        }
    }

    /** Opens Health Connect, or its Play Store page when it must be installed or updated. */
    @PluginMethod
    fun openSettings(call: PluginCall) {
        val act = activity
        try {
            if (sdk() == HealthConnectClient.SDK_AVAILABLE) {
                act.startActivity(Intent(HealthConnectClient.ACTION_HEALTH_CONNECT_SETTINGS))
            } else {
                val market = Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=$PROVIDER&url=healthconnect%3A%2F%2Fonboarding"))
                market.setPackage("com.android.vending")
                try {
                    act.startActivity(market)
                } catch (e: Exception) {
                    act.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=$PROVIDER")))
                }
            }
            call.resolve()
        } catch (e: Exception) {
            fail(call, e)
        }
    }

    /** Total steps per local day, de-duplicated across apps by Health Connect. */
    @PluginMethod
    fun readSteps(call: PluginCall) {
        if (!ready(call)) return
        val (from, to) = range(call) ?: return
        scope.launch {
            try {
                val res = client().aggregateGroupByPeriod(
                    AggregateGroupByPeriodRequest(
                        metrics = setOf(StepsRecord.COUNT_TOTAL),
                        timeRangeFilter = TimeRangeFilter.between(from.atStartOfDay(), to.plusDays(1).atStartOfDay()),
                        timeRangeSlicer = Period.ofDays(1),
                    )
                )
                val days = JSArray()
                for (b in res) {
                    val n = b.result[StepsRecord.COUNT_TOTAL] ?: continue
                    val o = JSObject()
                    o.put("date", b.startTime.toLocalDate().toString())
                    o.put("steps", n)
                    days.put(o)
                }
                val r = JSObject()
                r.put("days", days)
                call.resolve(r)
            } catch (e: Exception) {
                fail(call, e)
            }
        }
    }

    /** Workouts (exercise sessions), with average heart rate when that permission is granted. */
    @PluginMethod
    fun readWorkouts(call: PluginCall) {
        if (!ready(call)) return
        val (from, to) = range(call) ?: return
        scope.launch {
            try {
                val zone = ZoneId.systemDefault()
                val start = from.atStartOfDay(zone).toInstant()
                val end = to.plusDays(1).atStartOfDay(zone).toInstant()
                val c = client()
                val hrOk = perms.getValue("heartRate") in granted()
                val list = JSArray()
                var token: String? = null
                do {
                    val res = c.readRecords(
                        ReadRecordsRequest(
                            recordType = ExerciseSessionRecord::class,
                            timeRangeFilter = TimeRangeFilter.between(start, end),
                            pageToken = token,
                        )
                    )
                    for (r in res.records) {
                        val offset = r.startZoneOffset ?: zone.rules.getOffset(r.startTime)
                        val o = JSObject()
                        o.put("id", r.metadata.id)
                        o.put("type", r.exerciseType)
                        o.put("sport", sportOf(r.exerciseType))
                        o.put("title", r.title ?: "")
                        o.put("date", r.startTime.atOffset(offset).toLocalDate().toString())
                        o.put("start", r.startTime.toEpochMilli())
                        o.put("end", r.endTime.toEpochMilli())
                        o.put("source", r.metadata.dataOrigin.packageName)
                        if (hrOk) {
                            try {
                                val ag = c.aggregate(
                                    AggregateRequest(
                                        metrics = setOf(HeartRateRecord.BPM_AVG),
                                        timeRangeFilter = TimeRangeFilter.between(r.startTime, r.endTime),
                                    )
                                )
                                ag[HeartRateRecord.BPM_AVG]?.let { o.put("bpmAvg", it) }
                            } catch (e: Exception) {
                                // Heart rate is optional; keep the workout without it.
                            }
                        }
                        list.put(o)
                    }
                    token = res.pageToken?.takeIf { it.isNotEmpty() }
                } while (token != null)
                val r = JSObject()
                r.put("workouts", list)
                call.resolve(r)
            } catch (e: Exception) {
                fail(call, e)
            }
        }
    }

    /** Weight readings in kg, oldest first. */
    @PluginMethod
    fun readWeight(call: PluginCall) {
        if (!ready(call)) return
        val (from, to) = range(call) ?: return
        scope.launch {
            try {
                val zone = ZoneId.systemDefault()
                val c = client()
                val list = JSArray()
                var token: String? = null
                do {
                    val res = c.readRecords(
                        ReadRecordsRequest(
                            recordType = WeightRecord::class,
                            timeRangeFilter = TimeRangeFilter.between(from.atStartOfDay(zone).toInstant(), to.plusDays(1).atStartOfDay(zone).toInstant()),
                            pageToken = token,
                        )
                    )
                    for (w in res.records) {
                        val offset = w.zoneOffset ?: zone.rules.getOffset(w.time)
                        val o = JSObject()
                        o.put("date", w.time.atOffset(offset).toLocalDate().toString())
                        o.put("time", w.time.toEpochMilli())
                        o.put("kg", w.weight.inKilograms)
                        list.put(o)
                    }
                    token = res.pageToken?.takeIf { it.isNotEmpty() }
                } while (token != null)
                val r = JSObject()
                r.put("entries", list)
                call.resolve(r)
            } catch (e: Exception) {
                fail(call, e)
            }
        }
    }

    /** Heart rate readings between {from, to} in milliseconds, at most a day apart. See [HealthReader.heart]. */
    @PluginMethod
    fun readHeart(call: PluginCall) {
        if (!ready(call)) return
        val from = call.data.optLong("from")
        val to = call.data.optLong("to")
        if (from <= 0 || to <= from || to - from > 24 * 3600_000L) {
            call.reject("from and to must be times in milliseconds, at most a day apart", "BAD_RANGE")
            return
        }
        answer(call) { HealthReader(client()).heart(from, to) }
    }

    /** Sleep that ended on the days {from, to}. See [HealthReader.sleep]. */
    @PluginMethod
    fun readSleep(call: PluginCall) {
        if (!ready(call)) return
        val (from, to) = range(call) ?: return
        answer(call) { HealthReader(client()).sleep(from, to, ZoneId.systemDefault()) }
    }

    /** Resting heart rate for the days {from, to}, from whatever was allowed. See [HealthReader.rest]. */
    @PluginMethod
    fun readRest(call: PluginCall) {
        if (!ready(call)) return
        val (from, to) = range(call) ?: return
        answer(call) {
            val g = granted()
            HealthReader(client()).rest(from, to, ZoneId.systemDefault(), perms.getValue("restingHeartRate") in g, perms.getValue("heartRate") in g)
        }
    }

    private fun answer(call: PluginCall, work: suspend () -> JSObject) {
        scope.launch {
            try {
                call.resolve(withContext(Dispatchers.Default) { work() })
            } catch (e: Exception) {
                fail(call, e)
            }
        }
    }

    private fun sportOf(t: Int): String = when (t) {
        ExerciseSessionRecord.EXERCISE_TYPE_RUNNING,
        ExerciseSessionRecord.EXERCISE_TYPE_RUNNING_TREADMILL -> "run"
        ExerciseSessionRecord.EXERCISE_TYPE_SWIMMING_POOL,
        ExerciseSessionRecord.EXERCISE_TYPE_SWIMMING_OPEN_WATER -> "swim"
        ExerciseSessionRecord.EXERCISE_TYPE_STRENGTH_TRAINING,
        ExerciseSessionRecord.EXERCISE_TYPE_WEIGHTLIFTING,
        ExerciseSessionRecord.EXERCISE_TYPE_CALISTHENICS,
        ExerciseSessionRecord.EXERCISE_TYPE_HIGH_INTENSITY_INTERVAL_TRAINING,
        ExerciseSessionRecord.EXERCISE_TYPE_ROWING_MACHINE,
        ExerciseSessionRecord.EXERCISE_TYPE_ELLIPTICAL,
        ExerciseSessionRecord.EXERCISE_TYPE_STAIR_CLIMBING_MACHINE -> "gym"
        else -> "other"
    }

    override fun handleOnDestroy() {
        scope.cancel()
        super.handleOnDestroy()
    }

    companion object {
        const val PROVIDER = "com.google.android.apps.healthdata"

        /** Mi Fitness, worldwide and Chinese edition. */
        val WATCH_APPS = listOf("com.xiaomi.wearable", "com.mi.health")
    }
}
