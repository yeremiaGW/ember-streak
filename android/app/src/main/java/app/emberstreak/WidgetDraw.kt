package app.emberstreak

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import java.time.LocalDateTime
import kotlin.math.ceil
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sqrt

/**
 * Draws the whole widget into one picture, in the pixel style of the app, and says where its buttons are.
 * There are three layouts, picked by the size the widget has on the home screen.
 */
class WidgetDraw(private val context: Context, private val st: WidgetState, private val look: WidgetLook?, private val now: LocalDateTime) {
    enum class Kind { SMALL, MEDIUM, LARGE }

    /** [taps] are in pixels of [bitmap]: "log", "live" and "0" to "6" for the days that can be opened. */
    class Result(val bitmap: Bitmap, val taps: Map<String, Rect>, val kind: Kind, val says: String)

    private val mood = st.mood(now.hour * 60 + now.minute)
    private val lines = look?.lines(mood, now.toLocalDate()) ?: listOf("Open the app to wake me.")
    private var says = ""
    private val ink = 0xFFF2F2EF.toInt()
    private val dim = 0xFF8C8C86.toInt()
    private val black = 0xFF0B0B0B.toInt()
    private val main = look?.main ?: 0xFFEB5A1E.toInt()
    private val taps = LinkedHashMap<String, Rect>()
    private val fill = Paint()
    private val pix = Paint().apply { isFilterBitmap = false; isAntiAlias = false }
    private val text = Paint(Paint.ANTI_ALIAS_FLAG)
    private val heavy = font(R.font.archivo_black)
    private val bold = font(R.font.archivo_bold)
    private val mono = font(R.font.mono_medium)
    private val monoBold = font(R.font.mono_bold)
    private lateinit var c: Canvas
    private var d = 1f

    private fun font(id: Int): Typeface = try {
        context.resources.getFont(id)
    } catch (e: Exception) {
        Typeface.DEFAULT_BOLD
    }

    private fun dp(v: Float) = (v * d).roundToInt()

    /** Draws at the resolution of the screen, or a little coarser when that would take more than [most] pixels. */
    fun draw(widthDp: Float, heightDp: Float, density: Float, most: Float = MAX_PIXELS): Result {
        val px = widthDp * heightDp * density * density
        d = if (px > most) density * sqrt(most / px) else density
        val w = max(40, dp(widthDp))
        val h = max(40, dp(heightDp))
        val bitmap = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        c = Canvas(bitmap)
        val kind = when {
            widthDp < 215 -> Kind.SMALL
            heightDp < 262 -> Kind.MEDIUM
            else -> Kind.LARGE
        }
        val inner = frame(w, h, max(1, (d * if (kind == Kind.SMALL) 2.2f else 2.6f).roundToInt()))
        when (kind) {
            Kind.SMALL -> small(inner)
            Kind.MEDIUM -> medium(inner)
            Kind.LARGE -> large(inner)
        }
        return Result(bitmap, taps, kind, says)
    }

    // ---------- pieces ----------

    private fun box(color: Int, l: Int, t: Int, r: Int, b: Int) {
        fill.color = color
        c.drawRect(l.toFloat(), t.toFloat(), r.toFloat(), b.toFloat(), fill)
    }

    /** Text by its baseline. Returns its width. */
    private fun put(s: String, x: Float, base: Float, size: Float, face: Typeface, color: Int, align: Paint.Align = Paint.Align.LEFT, spacing: Float = 0f): Float {
        set(size, face, spacing)
        text.color = color
        text.textAlign = align
        c.drawText(s, x, base, text)
        return text.measureText(s)
    }

    private fun set(size: Float, face: Typeface, spacing: Float) {
        text.typeface = face
        text.textSize = size * d
        text.letterSpacing = spacing
    }

    private fun wide(s: String, size: Float, face: Typeface, spacing: Float = 0f): Float {
        set(size, face, spacing)
        return text.measureText(s)
    }

    private fun wrap(s: String, size: Float, width: Int): List<String> {
        val out = ArrayList<String>()
        var row = ""
        for (word in s.split(' ')) {
            val t = if (row.isEmpty()) word else "$row $word"
            if (row.isNotEmpty() && wide(t, size, mono, MONO) > width) {
                out.add(row)
                row = word
            } else row = t
        }
        if (row.isNotEmpty()) out.add(row)
        return out
    }

    /**
     * The frame from the page is drawn for a much bigger box. Its corners and edges are taken from the matching sides,
     * and the crest from the middle, so it fits any size without stretching a pixel. Returns the space inside.
     */
    private fun frame(w: Int, h: Int, u: Int): Rect {
        val f = look?.frame
        val over = look?.over ?: 1
        val side = if (over > 1) 3 else 1
        val low = if (over > 1) 3 else 1
        val most = (f?.width ?: 212) - 2 * (REACH - side)
        val cols = min(w / u, most)
        val rows = min(h / u, most)
        val x0 = (w - cols * u) / 2
        val y0 = (h - rows * u) / 2
        val inner = Rect(x0 + (side + 3) * u, y0 + (over + 3) * u, x0 + (cols - side - 3) * u, y0 + (rows - low - 3) * u)
        if (f == null) {
            box(black, x0, y0, x0 + cols * u, y0 + rows * u)
            box(ink, x0 + u, y0 + u, x0 + (cols - 1) * u, y0 + (rows - 1) * u)
            box(0xFF0E0E0D.toInt(), x0 + 2 * u, y0 + 2 * u, x0 + (cols - 2) * u, y0 + (rows - 2) * u)
            return inner
        }
        fun copy(sx: Int, sy: Int, cw: Int, ch: Int, dx: Int, dy: Int) =
            c.drawBitmap(f, Rect(sx, sy, sx + cw, sy + ch), Rect(x0 + dx * u, y0 + dy * u, x0 + (dx + cw) * u, y0 + (dy + ch) * u), pix)
        // The two halves meet where the upper edge is calm, so no plate, wave or flame is cut in half.
        val tall = { x: Int -> (0 until REACH).count { f.getPixel(x, it) ushr 24 != 0 } }
        val from = REACH - side
        val meet = { m: Int -> (m - 4 until m + 4).map { if (it < m) tall(from + it) else tall(f.width - from - cols + it) }.zipWithNext { p, q -> if (p == q) 0 else 1 }.sum() }
        val left = (cols / 2 - 12..cols / 2 + 12).filter { it in 5..cols - 5 }.minByOrNull { meet(it) * 20 + kotlin.math.abs(it - cols / 2) } ?: (cols / 2)
        val right = cols - left
        val up = rows / 2
        val down = rows - up
        val sl = REACH - side
        val sr = f.width - (REACH - side) - right
        val su = REACH - over
        val sd = f.height - (REACH - low) - down
        copy(sl, su, left, up, 0, 0)
        copy(sr, su, right, up, left, 0)
        copy(sl, sd, left, down, 0, up)
        copy(sr, sd, right, down, left, up)
        val crest = 21
        if (over > 1 && cols > 60) copy((f.width - 1) / 2 - crest / 2, f.height - (REACH - low) - 7, crest, 7, (cols - 1) / 2 - crest / 2, rows - 7)
        return inner
    }

    /** Ember in its scene, filling the box. [fx] and [fy] say where in the box its middle goes. */
    private fun ember(r: Rect, view: Float, fx: Float, fy: Float) {
        c.save()
        c.clipRect(r)
        fill.color = 0xFF0E0E0D.toInt()
        c.drawRect(r, fill)
        fill.color = ((look?.bg ?: 0xFF24110A.toInt()) and 0xFFFFFF) or (0xA0 shl 24)
        c.drawRect(r, fill)
        val art = look?.art(mood)
        if (art == null) {
            val s = (min(r.width(), r.height()) * .62f).toInt()
            val x = (r.left + r.width() * fx - s / 2).toInt()
            val y = (r.top + r.height() * fy - s / 2).toInt()
            context.getDrawable(R.drawable.ic_widget_ember)?.run {
                setBounds(x, y, x + s, y + s)
                draw(c)
            }
        } else {
            // whole screen pixels per art pixel, and never less than the box needs
            val u = max(max(1, (r.height() / view).roundToInt()), max(ceil(r.width() / art.width.toFloat()).toInt(), ceil(r.height() / art.height.toFloat()).toInt()))
            val aw = art.width * u
            val ah = art.height * u
            // in a narrow box the view moves over to the face, which is right of the middle
            val face = (40 - r.width() / u).coerceIn(0, 9) * u
            val x = (r.left + r.width() * fx - aw * .5f - face).roundToInt().coerceIn(r.right - aw, r.left)
            val y = (r.top + r.height() * fy - ah * MIDDLE).roundToInt().coerceIn(r.bottom - ah, r.top)
            c.drawBitmap(art, null, Rect(x, y, x + aw, y + ah), pix)
        }
        c.restore()
    }

    /** The seven days as blocks. With [names] the letters go below, and the days up to today can be tapped. */
    private fun days(l: Int, t: Int, r: Int, high: Int, names: Boolean, minutes: Boolean) {
        val gap = dp(if (r - l < dp(130f)) 2.5f else 4f)
        val w = (r - l - gap * 6) / 7f
        val edge = max(1, dp(2.4f))
        for (i in 0..6) {
            val x0 = (l + i * (w + gap)).roundToInt()
            val x1 = (l + i * (w + gap) + w).roundToInt()
            val on = st.days[i]
            val isNow = i == st.today
            if (isNow) {
                val o = max(1, dp(1.8f))
                box(ink, x0 - o, t - o, x1 + o, t + high + o)
            }
            box(if (on) main else 0xFF262623.toInt(), x0, t, x1, t + high)
            if (on) box(0x55FFFFFF, x0, t, x1, t + edge)
            box(if (on) 0x38000000 else 0xFF1A1A18.toInt(), x0, t + high - edge, x1, t + high)
            if (minutes && on && st.minutes[i] > 0) {
                val s = st.minutes[i].toString()
                put(s, (x0 + x1) / 2f, t + high / 2f + 4 * d, if (s.length > 2) 10f else 11.5f, bold, black, Paint.Align.CENTER)
            }
            if (names) {
                put("MTWTFSS".substring(i, i + 1), (x0 + x1) / 2f, t + high + 13 * d, 10.5f, monoBold, if (isNow) ink else dim, Paint.Align.CENTER)
                if (i <= st.today) taps[i.toString()] = Rect(x0 - gap / 2, t - dp(5f), x1 + gap / 2, t + high + dp(17f))
            }
        }
    }

    /** A chunky key, like the ones in Ember's text box. */
    private fun key(id: String, label: String, r: Rect, size: Float, hot: Boolean) {
        val n = max(1, dp(2.4f))
        fill.color = if (hot) main else 0xFF262623.toInt()
        c.drawRect(r.left.toFloat(), (r.top + n).toFloat(), r.right.toFloat(), (r.bottom - n).toFloat(), fill)
        c.drawRect((r.left + n).toFloat(), r.top.toFloat(), (r.right - n).toFloat(), r.bottom.toFloat(), fill)
        box(if (hot) 0x59FFFFFF else 0xFF3C3C37.toInt(), r.left + n, r.top, r.right - n, r.top + n)
        box(if (hot) 0x47000000 else 0xFF131312.toInt(), r.left + n, r.bottom - n * 2, r.right - n, r.bottom)
        put(label, r.exactCenterX(), r.exactCenterY() + (size * .36f - 1.2f) * d, size, bold, if (hot) black else ink, Paint.Align.CENTER)
        taps[id] = Rect(r)
    }

    /** Emblem, name of the form and level. Its lower left corner is at ([l], [b]). */
    private fun tag(l: Int, b: Int, size: Float, room: Int, long: Boolean) {
        val name = look?.name ?: "Ember"
        val lv = (if (long) "Lv " else "") + st.level
        val dot = if (look?.icon.isNullOrEmpty()) 0 else max(1, (size * d / 8.5f).roundToInt())
        val h = dp(size * 1.75f)
        val pad = dp(6f)
        var s = size
        fun all() = pad * 2 + (if (dot > 0) dot * 8 + dp(5f) else 0) + wide(name, s, bold) + dp(11f) + wide(lv, s - 1.5f, monoBold)
        while (s > 8.5f && all() > room) s -= .5f
        val n = max(1, dp(2.4f))
        val r = l + all().roundToInt()
        box(main, l, b - h + n, r, b - n)
        box(main, l + n, b - h, r - n, b)
        var x = l + pad
        if (dot > 0) {
            val y = b - h / 2 - dot * 4
            look!!.icon.forEachIndexed { j, v -> for (i in 0..7) if (v and (128 shr i) != 0) box(black, x + i * dot, y + j * dot, x + (i + 1) * dot, y + (j + 1) * dot) }
            x += dot * 8 + dp(5f)
        }
        val base = b - h / 2f + s * .35f * d
        x += put(name, x.toFloat(), base, s, bold, black).roundToInt() + dp(5f)
        box(0x59000000, x, b - h / 2 - dp(6f), x + max(1, dp(1.6f)), b - h / 2 + dp(6f))
        put(lv, x + 6 * d, base, s - 1.5f, monoBold, black)
    }

    /** The streak number with its unit next to it. Returns the right edge. */
    private fun streak(l: Int, base: Int, size: Float): Int {
        val w = put(st.streak.toString(), l.toFloat(), base.toFloat(), size, heavy, ink, spacing = -.04f)
        val x = l + w + 6 * d
        val u = size * .37f
        put("week", x, base - u * 1.02f * d, u, bold, ink)
        return (x + put("streak", x, base.toFloat(), u, bold, ink)).roundToInt()
    }

    /** Ember's line and the fact below it, sitting on [b]. The line is left out when there is no room for any whole one. */
    private fun talk(l: Int, t: Int, r: Int, b: Int, size: Float, fact: String) {
        var s = size
        while (s > 8f && wide(fact, s, mono, MONO) > r - l) s -= .5f
        val step = s * 1.36f * d
        put(fact, l.toFloat(), b - 3.5f * d, s, mono, look?.fact ?: 0xFFFFB27A.toInt(), spacing = MONO)
        val room = ((b - t) / step).toInt() - 1
        var z = s
        var rows = emptyList<String>()
        for (x in lines) {
            z = s
            rows = wrap(x, z, r - l)
            while (rows.size > room && z > s - 1.5f && z > 9.5f) {
                z -= .5f
                rows = wrap(x, z, r - l)
            }
            if (rows.size > room) continue
            says = x
            break
        }
        if (says.isEmpty()) return
        rows.forEachIndexed { i, x -> put(x, l.toFloat(), b - 3.5f * d - step * (rows.size - i), z, mono, ink, spacing = MONO) }
    }

    // ---------- layouts ----------

    private fun small(r: Rect) {
        ember(r, 47f, .5f, .43f)
        val top = r.bottom - dp(62f)
        fill.shader = LinearGradient(0f, top.toFloat(), 0f, r.bottom - 14 * d, 0x000B0B0B, 0xF20B0B0B.toInt(), Shader.TileMode.CLAMP)
        c.drawRect(RectF(r.left.toFloat(), top.toFloat(), r.right.toFloat(), r.bottom.toFloat()), fill)
        fill.shader = null
        val base = r.bottom - dp(8f)
        val x = r.left + dp(7f)
        val w = put(st.streak.toString(), x.toFloat(), base.toFloat(), 32f, heavy, ink, spacing = -.04f)
        days((x + w + 7 * d).roundToInt(), base - dp(11f), r.right - dp(8f), dp(11f), names = false, minutes = false)
    }

    private fun medium(r: Rect) {
        val split = r.left + (r.width() * if (r.width() < dp(250f)) .36f else .4f).toInt()
        ember(Rect(r.left, r.top, split, r.bottom), 44f, .5f, .42f)
        // A widget one row high has no room for the name, the letters and Ember's line.
        val low = r.height() < dp(112f)
        if (!low) tag(r.left + dp(5f), r.bottom - dp(5f), 12f, split - r.left - dp(8f), false)
        val l = split + dp(9f)
        val e = r.right - dp(6f)
        val size = if (low) 28f else 34f
        val base = r.top + dp(if (low) 27f else 34f)
        val end = streak(l, base, size)
        if (!st.trained && mood != Mood.SLEEP) {
            val bw = min(dp(66f), e - end - dp(8f))
            if (bw >= dp(38f)) key("log", "LOG", Rect(e - bw, r.top + dp(if (low) 1f else 3f), e, r.top + dp(if (low) 31f else 39f)), if (bw < dp(50f)) 12f else 14f, true)
        }
        val b = r.bottom - dp(if (low) 2f else 4f)
        val high = dp(if (low) 14f else 18f)
        // what is left over goes between the rows
        val spare = b - base - high - dp(if (low) 18f else 63f)
        val t = base + if (low) max(dp(7f), spare / 2) else dp(10f) + max(0, spare) / 3
        days(l, t, e, high, names = !low, minutes = r.height() > dp(150f))
        talk(l, if (low) b else t + high + dp(17f), e, b, 12.5f, st.note)
    }

    private fun large(r: Rect) {
        val l = r.left + dp(6f)
        val e = r.right - dp(6f)
        var b = r.bottom - dp(6f)
        val full = r.height() > dp(290f)
        val gap = dp(if (full) 11f else 8f)
        val go = (l + (e - l) * .6f).toInt()
        key("log", if (st.trained) "Log more" else "Log workout", Rect(l, b - dp(42f), go - dp(4f), b), 15f, !st.trained)
        key("live", "Go live", Rect(go + dp(4f), b - dp(42f), e, b), 14f, false)
        b -= dp(42f) + gap
        if (full) {
            val base = b - 1f * d
            var right = e.toFloat()
            if (st.questsOf > 0) {
                put("Quests ${st.quests}/${st.questsOf}", right, base, 12f, mono, ink, Paint.Align.RIGHT, MONO)
                right -= wide("Quests ${st.quests}/${st.questsOf}", 12f, mono, MONO) + 10 * d
            }
            val x = l + put("XP", l.toFloat(), base, 12f, mono, ink, spacing = MONO) + 8 * d
            val n = max(4, ((right - x) / (8 * d)).toInt())
            for (i in 0 until n) {
                val s = x + i * (right - x) / n
                box(if (i < (n * st.xp + 50) / 100) main else 0xFF33332F.toInt(), s.roundToInt(), b - dp(10f), (s + 6 * d).roundToInt(), b - dp(1f))
            }
            b -= dp(12f) + gap
        }
        val high = dp(24f)
        days(l, b - dp(14f) - high, e, high, names = true, minutes = true)
        b -= dp(14f) + high + dp(7f)
        val size = 13.5f
        val fact = st.note + if (st.streak > 0 && st.left > 0 && "streak" !in st.note) " · streak ${st.streak}" else ""
        val rows = min(2, wrap(lines.firstOrNull() ?: "", size, e - l).size)
        val t = b - (size * 1.36f * d * (rows + 1)).toInt() - dp(3f)
        talk(l, t, e, b, size, fact)
        val art = Rect(r.left, r.top, r.right, t - dp(16f))
        ember(art, 42f, .5f, .5f)
        tag(l, art.bottom + dp(12f), 14f, e - l, true)
        val w = wide(st.streak.toString(), 34f, heavy, -.04f) + wide("streak", 34f * .37f, bold) + 24 * d
        box(0xD00B0B0B.toInt(), l, r.top + dp(6f), l + w.roundToInt(), r.top + dp(46f))
        streak(l + dp(8f), r.top + dp(38f), 34f)
    }

    companion object {
        /** A home screen only takes so much picture data. */
        const val MAX_PIXELS = 1_600_000f
        private const val MONO = -.03f

        /** How far the page's frame picture reaches outside its box on every side. */
        private const val REACH = 6

        /** Where Ember's middle is in its picture, from the top. */
        private const val MIDDLE = .5f
    }
}
