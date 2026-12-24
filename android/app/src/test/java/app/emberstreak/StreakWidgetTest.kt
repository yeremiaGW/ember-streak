package app.emberstreak

import android.app.Application
import android.appwidget.AppWidgetManager
import android.content.Context
import android.graphics.Bitmap
import android.graphics.drawable.BitmapDrawable
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File
import java.time.LocalDate
import java.time.LocalDateTime

/** The home screen widget: what it says on a given date, what it draws at each size, and where its taps go. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [35], qualifiers = "w393dp-h851dp-xxhdpi")
class StreakWidgetTest {
    // Saved on Wednesday 23 December 2026: Monday and Wednesday active, a 5-week streak that needs this week to carry on.
    private val snap = """{"wk":"2026-12-21","week":[1,0,1,0,0,0,0],"goal":4,"streak":5,"next":0,"lv":26,"xp":62,"q":1,"qn":3,"min":[45,0,120,0,0,0,0]}"""
    private val ctx: Context get() = RuntimeEnvironment.getApplication()
    private val lookJson = javaClass.getResource("/look.json")!!.readText()
    private fun at(day: Int, hour: Int = 18): LocalDateTime = LocalDate.of(2026, 12, 20).plusDays(day.toLong()).atTime(hour, 4)
    private fun week(days: String, streak: Int = 9) =
        """{"wk":"2026-12-21","week":[$days],"goal":4,"streak":$streak,"next":0,"lv":26,"xp":62,"q":1,"qn":3,"min":[45,60,30,0,0,0,0]}"""

    @Test
    fun sameWeekShowsTheSnapshot() {
        val s = WidgetState.from(snap, LocalDate.of(2026, 12, 23))
        assertEquals(5, s.streak)
        assertEquals(listOf(true, false, true, false, false, false, false), s.days)
        assertEquals(2, s.today)
        assertEquals(120, s.minutes[2])
        assertEquals("2 of 4 · 2 more by Sunday", s.note)
        assertEquals(Mood.BLAZE, s.mood(18 * 60))
        assertEquals("2 more days by Sunday", WidgetState.from(snap, LocalDate.of(2026, 12, 24)).note)
    }

    @Test
    fun theLastChanceIsNamed() {
        val three = """{"wk":"2026-12-21","week":[1,1,1,0,0,0,0],"goal":4,"streak":5,"next":0}"""
        val sunday = WidgetState.from(three, LocalDate.of(2026, 12, 27))
        assertEquals("Train today, save streak 5", sunday.note)
        assertEquals(Mood.RISK, sunday.mood(12 * 60))
        assertEquals("Train today to make it", WidgetState.from(three.replace("\"next\":0", "\"next\":5"), LocalDate.of(2026, 12, 27)).note)
        assertEquals("2 days needed, 2 left", WidgetState.from(snap, LocalDate.of(2026, 12, 26)).note)
        assertEquals("2 of 4 days this week", WidgetState.from(snap, LocalDate.of(2026, 12, 27)).note)
        assertEquals(Mood.CALM, WidgetState.from(snap, LocalDate.of(2026, 12, 27)).mood(12 * 60))
    }

    @Test
    fun aWeekOnGoalSaysSo() {
        val s = WidgetState.from("""{"wk":"2026-12-21","week":[1,1,1,1,0,0,0],"goal":4,"streak":6,"next":6}""", LocalDate.of(2026, 12, 27))
        assertEquals(6, s.streak)
        assertEquals("Week done: 4 days", s.note)
        assertEquals(Mood.HIT, s.mood(12 * 60))
    }

    @Test
    fun itSleepsAtNight() {
        val s = WidgetState.from(snap, LocalDate.of(2026, 12, 23))
        assertEquals(listOf(Mood.SLEEP, Mood.SLEEP, Mood.BLAZE, Mood.BLAZE, Mood.SLEEP), listOf(0, 4, 5, 22, 23).map { s.mood(it * 60) })
        assertEquals(at(3, 0).withHour(5).withMinute(0), WidgetState.nextChange(at(3, 0)))
        assertEquals(at(3, 23).withMinute(0), WidgetState.nextChange(at(3, 18)))
        assertEquals(at(4, 0).withMinute(0), WidgetState.nextChange(at(3, 23)))
    }

    @Test
    fun itSleepsWhenItsOwnerDoes() {
        // To bed at 23:40, up at 6:50.
        val s = WidgetState.from(snap.dropLast(1) + ",\"bed\":1420,\"wake\":410}", LocalDate.of(2026, 12, 23))
        assertEquals(listOf(true, true, false, false, true), listOf(0, 409, 410, 1419, 1420).map { s.mood(it) == Mood.SLEEP })
        assertEquals(at(3, 6).withMinute(50), WidgetState.nextChange(at(3, 2), s.bed, s.wake))
        assertEquals(at(3, 23).withMinute(40), WidgetState.nextChange(at(3, 6).withMinute(50), s.bed, s.wake))
        assertEquals(at(4, 0).withMinute(0), WidgetState.nextChange(at(3, 23).withMinute(40), s.bed, s.wake))
        // Someone who works at night sleeps from 1:10 to 8:30, or by day.
        val late = WidgetState.from(snap.dropLast(1) + ",\"bed\":70,\"wake\":510}", LocalDate.of(2026, 12, 23))
        assertEquals(listOf(false, true, true, false, false), listOf(0, 70, 509, 510, 1430).map { late.mood(it) == Mood.SLEEP })
        assertEquals(at(3, 1).withMinute(10), WidgetState.nextChange(at(3, 0), late.bed, late.wake))
        // Nonsense keeps the usual hours.
        val odd = WidgetState.from(snap.dropLast(1) + ",\"bed\":4000,\"wake\":-3}", LocalDate.of(2026, 12, 23))
        assertEquals(WidgetState.BED to WidgetState.WAKE, odd.bed to odd.wake)
    }

    @Test
    fun nextWeekStartsEmptyAndCarriesTheStreakTheAppGave() {
        val hit = WidgetState.from("""{"wk":"2026-12-21","week":[1,1,1,1,0,0,0],"goal":4,"streak":6,"next":6,"lv":26,"q":2,"qn":3}""", LocalDate.of(2026, 12, 28))
        assertEquals(6, hit.streak)
        assertEquals(0, hit.done)
        assertEquals(0, hit.today)
        assertEquals(26, hit.level)
        assertEquals(0, hit.quests)
        val missed = WidgetState.from(snap, LocalDate.of(2026, 12, 29))
        assertEquals(0, missed.streak)
        assertEquals("4 more days by Sunday", missed.note)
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
    fun aBrokenLookNeverReplacesAGoodOne() {
        assertNull(WidgetLook.load(ctx))
        WidgetLook.save(ctx, lookJson)
        assertTrue(runCatching { WidgetLook.save(ctx, "nope") }.isFailure)
        val l = WidgetLook.load(ctx)!!
        assertEquals("Comet", l.name)
        for (m in Mood.entries) {
            assertNotNull(l.art(m))
            val day = l.lines(m, LocalDate.of(2026, 12, 23))
            assertTrue(day.isNotEmpty() && day.all { it.isNotEmpty() })
            assertEquals("all lines get their turn", day.toSet(), day.indices.map { l.lines(m, LocalDate.of(2026, 12, 23).plusDays(it.toLong())).first() }.toSet())
        }
        val odd = WidgetLook(JSONObject("""{"hi":"red?","icon":"zz","art":{"calm":"!!"}}"""))
        assertNull(odd.art(Mood.CALM))
        assertNull(odd.frame)
    }

    /** Every state at many sizes. The pictures land in build/widget for a look. */
    @Test
    fun drawsEverySizeAndState() {
        val out = File("build/widget").apply { mkdirs() }
        val look = WidgetLook(JSONObject(lookJson))
        val states = listOf(
            Triple("calm", week("1,0,0,0,0,0,0"), at(2)), Triple("blaze", week("1,1,1,0,0,0,0"), at(3)), Triple("risk", week("1,1,0,1,0,0,0"), at(7)),
            Triple("sleep", week("1,1,0,0,0,0,0"), at(3, 23)), Triple("hit", week("1,1,1,1,0,0,0", 123), at(6)), Triple("empty", "", at(1)),
        )
        val sizes = listOf(110 to 110, 164 to 164, 180 to 110, 250 to 110, 250 to 180, 344 to 120, 344 to 164, 360 to 200, 250 to 300, 344 to 280, 344 to 372, 390 to 430, 620 to 420, 800 to 700)
        for ((name, json, now) in states) for ((w, h) in sizes) for (l in listOf(look, null)) {
            if (l == null && name != "empty") continue
            val r = WidgetDraw(ctx, WidgetState.from(json, now.toLocalDate()), l, now).draw(w.toFloat(), h.toFloat(), 2.75f)
            assertTrue("$name $w×$h uses too much memory", r.bitmap.width * r.bitmap.height < WidgetDraw.MAX_PIXELS * 1.01f)
            for ((id, t) in r.taps) assertTrue("$name $w×$h $id $t", t.left >= 0 && t.top >= 0 && t.right <= r.bitmap.width && t.bottom <= r.bitmap.height && t.width() > 0 && t.height() > 0)
            if (r.kind == WidgetDraw.Kind.LARGE) assertTrue(r.taps.containsKey("live") && r.taps.containsKey("log"))
            assertFalse("tomorrow can't be opened", r.taps.containsKey((now.dayOfWeek.value).toString()))
            File(out, "${name}_${w}x$h${if (l == null) "_nolook" else ""}.png").outputStream().use { r.bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
        }
    }

    @Test
    fun theLayoutInflatesAndTapsOpenTheRightPlace() {
        ctx.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY, snap).commit()
        WidgetLook.save(ctx, lookJson)
        val root = StreakWidget.build(ctx, at(4), 344f, 372f).apply(ctx, FrameLayout(ctx))
        assertEquals(android.R.id.background, root.id)
        val art = root.findViewById<ImageView>(R.id.widget_art)
        assertTrue(art.contentDescription.startsWith("Comet, level 26. 5 week streak. 2 of 4 days this week. 2 more days by Sunday."))
        fun tap(id: Int): String? {
            assertTrue(root.findViewById<View>(id).performClick())
            return shadowOf(ctx as Application).nextStartedActivity?.getStringExtra(StreakWidget.GO)
        }
        assertEquals("today", tap(R.id.widget_art))
        assertEquals("log", tap(R.id.widget_log_tap))
        assertEquals("live", tap(R.id.widget_live_tap))
        assertEquals("day:2026-12-21", tap(R.id.widget_d0_tap))
        assertEquals("day:2026-12-24", tap(R.id.widget_d3_tap))
        assertEquals(View.GONE, root.findViewById<View>(R.id.widget_d4).visibility)
        val small = StreakWidget.build(ctx, at(4), 164f, 164f).apply(ctx, FrameLayout(ctx))
        assertEquals(View.GONE, small.findViewById<View>(R.id.widget_log).visibility)
    }

    /** The empty views on top must lie exactly over the buttons in the picture, also when the picture is coarser than the screen. */
    private fun lineUp() {
        ctx.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY, week("1,1,0,1,0,0,0")).commit()
        WidgetLook.save(ctx, lookJson)
        val screen = ctx.resources.displayMetrics
        val ids = mapOf("log" to R.id.widget_log_tap, "live" to R.id.widget_live_tap, "0" to R.id.widget_d0_tap, "6" to R.id.widget_d6_tap)
        for ((w, h) in listOf(250 to 110, 344 to 164, 344 to 280, 344 to 372, 390 to 560)) {
            val wide = (w * screen.density).toInt()
            val high = (h * screen.density).toInt()
            val root = StreakWidget.build(ctx, at(7), w.toFloat(), h.toFloat()).apply(ctx, FrameLayout(ctx))
            root.measure(View.MeasureSpec.makeMeasureSpec(wide, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(high, View.MeasureSpec.EXACTLY))
            root.layout(0, 0, wide, high)
            val art = root.findViewById<ImageView>(R.id.widget_art).drawable as BitmapDrawable
            assertTrue("${w}x$h fits the memory Android allows", art.bitmap.byteCount < 6L * screen.widthPixels * screen.heightPixels)
            assertEquals("${w}x$h fills its space", wide.toFloat(), art.intrinsicWidth.toFloat(), 3f)
            val scale = wide.toFloat() / art.bitmap.width
            val taps = WidgetDraw(ctx, WidgetState.from(week("1,1,0,1,0,0,0"), at(7).toLocalDate()), WidgetLook.load(ctx), at(7))
                .draw(w.toFloat(), h.toFloat(), screen.density, minOf(WidgetDraw.MAX_PIXELS, screen.widthPixels * screen.heightPixels * .75f)).taps
            for ((id, view) in ids) {
                val r = taps[id] ?: continue
                val v = root.findViewById<View>(view)
                val at = intArrayOf(v.left + (v.parent as View).left, v.top + (v.parent as View).top, v.right + (v.parent as View).left, v.bottom + (v.parent as View).top)
                listOf(r.left, r.top, r.right, r.bottom).forEachIndexed { i, x -> assertEquals("${w}x$h $id side $i", x * scale, at[i].toFloat(), 3f) }
            }
        }
    }

    @Test
    fun tapsLieOverTheButtons() = lineUp()

    @Test
    @Config(sdk = [35], qualifiers = "w360dp-h780dp-xxxhdpi")
    fun tapsLieOverTheButtonsOnASharperScreen() = lineUp()

    @Test
    @Config(sdk = [26], qualifiers = "w360dp-h640dp-xhdpi")
    fun tapsLieOverTheButtonsOnAnOldPhone() = lineUp()

    @Test
    fun aWidgetOnTheHomeScreenRedraws() {
        val m = shadowOf(AppWidgetManager.getInstance(ctx))
        val id = m.createWidget(StreakWidget::class.java, R.layout.widget_streak)
        StreakWidget.refresh(ctx)
        assertNotNull(m.getViewFor(id).findViewById<ImageView>(R.id.widget_art).drawable)
    }
}
