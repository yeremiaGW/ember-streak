package app.emberstreak

import org.json.JSONArray
import org.json.JSONObject
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.temporal.TemporalAdjusters

/** How Ember looks on the widget. The names are the ones the page uses for its pictures and lines. */
enum class Mood(val art: String, val say: String) {
    CALM("calm", "calm"), HIT("calm", "hit"), BLAZE("blaze", "blaze"), RISK("risk", "risk"), SLEEP("sleep", "sleep")
}

/**
 * What the home screen widget shows on a given date, worked out from the last snapshot the app saved.
 *
 * The snapshot names the week it was made in. In that week it is shown as it is. In the week after,
 * the days are empty again and the streak is the one the app said to carry over. Any later, the
 * streak has run out. Level and XP don't depend on the week.
 */
data class WidgetState(
    val streak: Int,
    val days: List<Boolean>,
    val today: Int,
    val goal: Int,
    val minutes: List<Int> = List(7) { 0 },
    val level: Int = 1,
    val xp: Int = 0,
    val quests: Int = 0,
    val questsOf: Int = 0,
    /** The streak survives this week even if the goal is missed (a streak freeze). */
    val safe: Boolean = false,
    /** When Ember falls asleep and wakes up, in minutes after midnight. The app sends the owner's own times once it knows them. */
    val bed: Int = BED,
    val wake: Int = WAKE,
) {
    val done: Int get() = days.count { it }
    val left: Int get() = maxOf(0, goal - done)
    val trained: Boolean get() = days[today]

    /** Days left in the week, today included. */
    val daysLeft: Int get() = 7 - today

    fun asleep(minute: Int): Boolean = if (bed > wake) minute >= bed || minute < wake else minute in bed until wake

    /** The mood at a time of the day, in minutes after midnight. */
    fun mood(minute: Int): Mood = when {
        asleep(minute) -> Mood.SLEEP
        trained -> Mood.BLAZE
        left == 0 -> Mood.HIT
        left == daysLeft -> Mood.RISK
        else -> Mood.CALM
    }

    /** What the week still needs, short enough for one line. */
    val note: String
        get() = when {
            left == 0 -> "Week done: $done days"
            trained -> "$done of $goal · $left more by Sunday"
            left > daysLeft -> "$done of $goal days this week"
            left == daysLeft && left == 1 -> if (streak > 0 && !safe) "Train today, save streak $streak" else "Train today to make it"
            left == daysLeft -> "$left days needed, $daysLeft left"
            else -> "$left more ${if (left == 1) "day" else "days"} by Sunday"
        }

    companion object {
        const val BED = 23 * 60
        const val WAKE = 5 * 60

        fun from(json: String?, date: LocalDate): WidgetState {
            val monday = date.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY))
            var st = WidgetState(0, List(7) { false }, date.dayOfWeek.value - 1, 4)
            try {
                if (!json.isNullOrEmpty()) {
                    val o = JSONObject(json)
                    st = st.copy(
                        goal = o.optInt("goal", 4).coerceIn(1, 7),
                        level = maxOf(1, o.optInt("lv", 1)),
                        xp = o.optInt("xp", 0).coerceIn(0, 100),
                        questsOf = o.optInt("qn", 0).coerceIn(0, 9),
                    )
                    val bed = o.optInt("bed", BED)
                    val wake = o.optInt("wake", WAKE)
                    if (bed in 0..1439 && wake in 0..1439 && bed != wake) st = st.copy(bed = bed, wake = wake)
                    val week = LocalDate.parse(o.optString("wk"))
                    val next = maxOf(0, o.optInt("next", 0))
                    if (week == monday) {
                        val streak = maxOf(0, o.optInt("streak", 0))
                        st = st.copy(
                            streak = streak,
                            days = seven(o.optJSONArray("week")).map { it == 1 },
                            minutes = seven(o.optJSONArray("min")),
                            quests = o.optInt("q", 0).coerceIn(0, st.questsOf),
                            safe = streak > 0 && next == streak,
                        )
                    } else if (week == monday.minusWeeks(1)) {
                        st = st.copy(streak = next)
                    }
                }
            } catch (e: Exception) {
                // An unreadable snapshot shows as an empty week.
            }
            return st
        }

        private fun seven(a: JSONArray?) = List(7) { i -> a?.optInt(i, 0) ?: 0 }

        /** The next moment the widget changes by itself: Ember falls asleep, a new day starts, or it wakes up. */
        fun nextChange(now: LocalDateTime, bed: Int = BED, wake: Int = WAKE): LocalDateTime {
            val day = now.toLocalDate()
            return listOf(day.atTime(wake / 60, wake % 60), day.atTime(bed / 60, bed % 60), day.plusDays(1).atStartOfDay()).filter { it.isAfter(now) }.min()
        }
    }
}
