package app.emberstreak

import android.content.Context
import android.widget.FrameLayout
import android.widget.TextView
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import java.time.LocalDate

/** The home screen widget: what it shows on a given date, and that its layout really inflates as a widget. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class StreakWidgetTest {
    // Saved on Wednesday 23 December 2026: Monday and Wednesday active, a 5-week streak that needs this week to carry on.
    private val snap = """{"wk":"2026-12-21","week":[1,0,1,0,0,0,0],"goal":4,"streak":5,"next":0}"""
    private val ctx: Context get() = RuntimeEnvironment.getApplication()

    @Test
    fun sameWeekShowsTheSnapshot() {
        val s = WidgetState.from(snap, LocalDate.of(2026, 12, 23))
        assertEquals(5, s.streak)
        assertEquals(listOf(true, false, true, false, false, false, false), s.days)
        assertEquals(2, s.today)
        assertEquals("2/4 · 2 more active days", s.note)
    }

    @Test
    fun aWeekOnGoalSaysSo() {
        val s = WidgetState.from("""{"wk":"2026-12-21","week":[1,1,1,1,0,0,0],"goal":4,"streak":6,"next":6}""", LocalDate.of(2026, 12, 27))
        assertEquals(6, s.streak)
        assertEquals(6, s.today)
        assertEquals("4/4 · this week counts", s.note)
    }

    @Test
    fun nextWeekStartsEmptyAndCarriesTheStreakTheAppGave() {
        val hit = WidgetState.from("""{"wk":"2026-12-21","week":[1,1,1,1,0,0,0],"goal":4,"streak":6,"next":6}""", LocalDate.of(2026, 12, 28))
        assertEquals(6, hit.streak)
        assertEquals(0, hit.done)
        assertEquals(0, hit.today)
        val missed = WidgetState.from(snap, LocalDate.of(2026, 12, 29))
        assertEquals(0, missed.streak)
        assertEquals("0/4 · 4 more active days", missed.note)
    }

    @Test
    fun laterWeeksShowNoStreak() {
        val s = WidgetState.from("""{"wk":"2026-12-21","week":[1,1,1,1,0,0,0],"goal":4,"streak":6,"next":6}""", LocalDate.of(2027, 1, 5))
        assertEquals(0, s.streak)
        assertEquals(0, s.done)
    }

    @Test
    fun nothingSavedOrUnreadableShowsAnEmptyWeek() {
        for (bad in listOf(null, "", "not json", """{"wk":"soon"}""")) {
            val s = WidgetState.from(bad, LocalDate.of(2026, 12, 23))
            assertEquals(0, s.streak)
            assertFalse(s.days.any { it })
            assertEquals(4, s.goal)
        }
    }

    @Test
    fun widgetLayoutInflatesAndShowsTheNumbers() {
        ctx.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY, snap).commit()
        val root = StreakWidget.build(ctx, LocalDate.of(2026, 12, 23)).apply(ctx, FrameLayout(ctx))
        assertEquals("5", root.findViewById<TextView>(R.id.widget_streak).text.toString())
        assertEquals("2/4 · 2 more active days", root.findViewById<TextView>(R.id.widget_note).text.toString())
        assertEquals("W", root.findViewById<TextView>(R.id.widget_l2).text.toString())
        assertTrue(root.hasOnClickListeners() || root.findViewById<android.view.View>(R.id.widget_root).hasOnClickListeners())
    }
}
