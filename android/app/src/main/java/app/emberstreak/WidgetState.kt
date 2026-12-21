package app.emberstreak

import org.json.JSONObject
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.temporal.TemporalAdjusters

/**
 * What the home screen widget shows on a given date, worked out from the last snapshot the app saved.
 *
 * The snapshot names the week it was made in. In that week it is shown as it is. In the week after,
 * the days are empty again and the streak is the one the app said to carry over. Any later, the
 * streak has run out.
 */
data class WidgetState(val streak: Int, val days: List<Boolean>, val today: Int, val goal: Int) {
    val done: Int get() = days.count { it }

    val note: String
        get() {
            val left = goal - done
            return when {
                left <= 0 -> "$done/$goal · this week counts"
                left == 1 -> "$done/$goal · 1 more active day"
                else -> "$done/$goal · $left more active days"
            }
        }

    companion object {
        fun from(json: String?, date: LocalDate): WidgetState {
            val monday = date.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY))
            val today = date.dayOfWeek.value - 1
            var streak = 0
            var goal = 4
            var days = List(7) { false }
            try {
                if (!json.isNullOrEmpty()) {
                    val o = JSONObject(json)
                    goal = o.optInt("goal", 4).coerceIn(1, 7)
                    val week = LocalDate.parse(o.optString("wk"))
                    if (week == monday) {
                        streak = o.optInt("streak", 0)
                        val a = o.optJSONArray("week")
                        days = List(7) { i -> a != null && a.optInt(i, 0) == 1 }
                    } else if (week == monday.minusWeeks(1)) {
                        streak = o.optInt("next", 0)
                    }
                }
            } catch (e: Exception) {
                // An unreadable snapshot shows as an empty week.
            }
            return WidgetState(maxOf(0, streak), days, today, goal)
        }
    }
}
