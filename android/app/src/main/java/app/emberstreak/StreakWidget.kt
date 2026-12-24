package app.emberstreak

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.os.Bundle
import android.view.View
import android.widget.RemoteViews
import java.time.LocalDateTime
import java.time.ZoneId
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Home screen widget: Ember as it looks right now, the week streak and this week's seven days, in three sizes.
 *
 * The app's data lives in the web page, so the page hands a small snapshot and Ember's pictures to [WidgetPlugin]
 * whenever they change. [WidgetDraw] draws from those. Android redraws the widget every half hour, and a quiet
 * alarm (it never wakes the phone) does it when Ember falls asleep, wakes up, or a new day starts.
 */
class StreakWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        for (id in ids) show(context, manager, id)
        plan(context)
    }

    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, options: Bundle?) = show(context, manager, id)

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        if (intent.action in REDRAW) refresh(context)
    }

    override fun onDisabled(context: Context) {
        context.getSystemService(AlarmManager::class.java)?.cancel(tick(context))
    }

    companion object {
        const val PREFS = "widget"
        const val KEY = "data"
        const val GO = "app.emberstreak.GO"
        private const val TICK = "app.emberstreak.WIDGET_TICK"
        private val REDRAW = setOf(TICK, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED)
        private val BOXES = linkedMapOf(
            "log" to (R.id.widget_log to R.id.widget_log_tap), "live" to (R.id.widget_live to R.id.widget_live_tap),
            "0" to (R.id.widget_d0 to R.id.widget_d0_tap), "1" to (R.id.widget_d1 to R.id.widget_d1_tap), "2" to (R.id.widget_d2 to R.id.widget_d2_tap),
            "3" to (R.id.widget_d3 to R.id.widget_d3_tap), "4" to (R.id.widget_d4 to R.id.widget_d4_tap), "5" to (R.id.widget_d5 to R.id.widget_d5_tap),
            "6" to (R.id.widget_d6 to R.id.widget_d6_tap),
        )
        private val DAYS = listOf("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")

        fun build(context: Context, now: LocalDateTime, widthDp: Float, heightDp: Float): RemoteViews {
            val saved = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null)
            val st = WidgetState.from(saved, now.toLocalDate())
            val look = WidgetLook.load(context)
            val screen = context.resources.displayMetrics
            // Android refuses pictures of more than one and a half screens. Stay at half of that.
            val most = min(WidgetDraw.MAX_PIXELS, screen.widthPixels * screen.heightPixels * .75f)
            val pic = WidgetDraw(context, st, look, now).draw(widthDp, heightDp, screen.density, most)
            // The picture can be coarser than the screen. Its density says so, and the tap areas are scaled up to match.
            val scale = widthDp * screen.density / pic.bitmap.width
            pic.bitmap.density = (screen.densityDpi / scale).roundToInt()
            val v = RemoteViews(context.packageName, R.layout.widget_streak)
            v.setImageViewBitmap(R.id.widget_art, pic.bitmap)
            v.setContentDescription(
                R.id.widget_art,
                "${look?.name ?: "Ember"}, level ${st.level}. ${st.streak} week streak. ${st.done} of ${st.goal} days this week. ${st.note}. ${pic.says}"
            )
            v.setOnClickPendingIntent(R.id.widget_art, open(context, 0, "today"))
            // Each button is an empty view on top of the picture, pushed into place with padding.
            BOXES.entries.forEachIndexed { n, (id, box) ->
                val r = pic.taps[id]
                v.setViewVisibility(box.first, if (r == null) View.GONE else View.VISIBLE)
                if (r != null) {
                    fun real(px: Int) = maxOf(0, (px * scale).roundToInt())
                    v.setViewPadding(box.first, real(r.left), real(r.top), real(pic.bitmap.width - r.right), real(pic.bitmap.height - r.bottom))
                    val day = id.toIntOrNull()
                    val to = if (day == null) id else "day:" + now.toLocalDate().minusDays((st.today - day).toLong())
                    v.setOnClickPendingIntent(box.second, open(context, n + 1, to))
                    v.setContentDescription(box.second, if (day == null) (if (id == "log") "Log workout" else "Go live") else DAYS[day] + if (st.days[day]) ", active" else ", no workout")
                }
            }
            return v
        }

        private fun open(context: Context, code: Int, to: String): PendingIntent {
            val i = Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra(GO, to)
            return PendingIntent.getActivity(context, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        }

        private fun show(context: Context, manager: AppWidgetManager, id: Int) {
            val o = manager.getAppWidgetOptions(id)
            val flat = context.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
            // Launchers give the size for both ways of holding the phone: narrow and tall, or wide and low.
            val w = o.getInt(if (flat) AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH else AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0)
            val h = o.getInt(if (flat) AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT else AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0)
            val known = w >= 60 && h >= 60
            manager.updateAppWidget(id, build(context, LocalDateTime.now(), if (known) w.toFloat() else 320f, if (known) h.toFloat() else 160f))
        }

        private fun tick(context: Context) = PendingIntent.getBroadcast(
            context, 0, Intent(context, StreakWidget::class.java).setAction(TICK), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        private fun plan(context: Context) {
            val now = LocalDateTime.now()
            val st = WidgetState.from(context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null), now.toLocalDate())
            val at = WidgetState.nextChange(now, st.bed, st.wake).plusSeconds(5).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
            context.getSystemService(AlarmManager::class.java)?.set(AlarmManager.RTC, at, tick(context))
        }

        /** Redraws every Ember Streak widget on the home screen. */
        fun refresh(context: Context) {
            val manager = AppWidgetManager.getInstance(context) ?: return
            val ids = manager.getAppWidgetIds(ComponentName(context, StreakWidget::class.java))
            if (ids.isEmpty()) return
            for (id in ids) show(context, manager, id)
            plan(context)
        }
    }
}
