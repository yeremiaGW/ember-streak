package app.emberstreak

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import java.time.LocalDate

/**
 * Home screen widget: the week streak and this week's seven days.
 *
 * The app's data lives in the web page, so the page hands a small snapshot to [WidgetPlugin]
 * whenever it changes. Android also redraws the widget every half hour, which is how it rolls
 * over to a new day or week while the app is closed.
 */
class StreakWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        val views = build(context, LocalDate.now())
        for (id in ids) manager.updateAppWidget(id, views)
    }

    companion object {
        const val PREFS = "widget"
        const val KEY = "data"
        private const val INK = 0xFFF2F2EF.toInt()
        private const val DIM = 0xFF8C8C86.toInt()
        private val DOTS = intArrayOf(
            R.id.widget_d0, R.id.widget_d1, R.id.widget_d2, R.id.widget_d3, R.id.widget_d4, R.id.widget_d5, R.id.widget_d6
        )
        private val LABELS = intArrayOf(
            R.id.widget_l0, R.id.widget_l1, R.id.widget_l2, R.id.widget_l3, R.id.widget_l4, R.id.widget_l5, R.id.widget_l6
        )

        fun build(context: Context, date: LocalDate): RemoteViews {
            val saved = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null)
            val st = WidgetState.from(saved, date)
            val v = RemoteViews(context.packageName, R.layout.widget_streak)
            v.setTextViewText(R.id.widget_streak, st.streak.toString())
            v.setTextViewText(R.id.widget_note, st.note)
            for (i in 0..6) {
                val now = i == st.today
                v.setImageViewResource(
                    DOTS[i],
                    when {
                        st.days[i] && now -> R.drawable.widget_dot_on_today
                        st.days[i] -> R.drawable.widget_dot_on
                        now -> R.drawable.widget_dot_today
                        else -> R.drawable.widget_dot_off
                    }
                )
                v.setTextColor(LABELS[i], if (now) INK else DIM)
            }
            val open = Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            v.setOnClickPendingIntent(
                R.id.widget_root,
                PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            )
            return v
        }

        /** Redraws every Ember Streak widget on the home screen. */
        fun refresh(context: Context) {
            val manager = AppWidgetManager.getInstance(context) ?: return
            val ids = manager.getAppWidgetIds(ComponentName(context, StreakWidget::class.java))
            if (ids.isNotEmpty()) manager.updateAppWidget(ids, build(context, LocalDate.now()))
        }
    }
}
