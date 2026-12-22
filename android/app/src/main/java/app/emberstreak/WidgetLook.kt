package app.emberstreak

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.util.AtomicFile
import android.util.Base64
import org.json.JSONObject
import java.io.File
import java.time.LocalDate

/**
 * How Ember and its frame look, as the page last sent it: the pictures (one pixel per art pixel), the colours of
 * the path and the lines Ember can say. The page sends it again when the form, the outfit or the scene changes.
 */
class WidgetLook(private val o: JSONObject) {
    val sig: String = o.optString("sig")
    val name: String = o.optString("name", "Ember").take(16)
    val hi = color("hi", 0xFFF2F2EF.toInt())
    val lo = color("lo", 0xFFA3A39E.toInt())
    val bg = color("bg", 0xFF24110A.toInt())
    val main = color("main", 0xFFEB5A1E.toInt())
    val fact = color("fact", 0xFFFFB27A.toInt())

    /** How many pixels the frame reaches above its box: flames, waves, rays or steel. */
    val over = o.optInt("over", 1).coerceIn(1, 6)

    /** The emblem of the path, 8 × 8 dots as 16 hex digits. */
    val icon: List<Int> = o.optString("icon").chunked(2).mapNotNull { it.toIntOrNull(16) }.let { if (it.size == 8) it else emptyList() }

    fun art(mood: Mood): Bitmap? = picture(mood.art)
    val frame: Bitmap? by lazy { picture("frame") }

    /** What Ember can say, starting with the line of the day. The others stand in when that one doesn't fit. */
    fun lines(mood: Mood, date: LocalDate): List<String> {
        val a = o.optJSONObject("say")?.optJSONArray(mood.say) ?: return emptyList()
        val n = a.length()
        return List(n) { i -> a.optString(Math.floorMod(date.toEpochDay() + i, n.toLong()).toInt()).take(110) }
    }

    private fun color(key: String, or: Int) = try {
        Color.parseColor(o.getString(key))
    } catch (e: Exception) {
        or
    }

    private fun picture(name: String): Bitmap? = try {
        val b = Base64.decode(o.getJSONObject("art").getString(name), Base64.DEFAULT)
        BitmapFactory.decodeByteArray(b, 0, b.size, BitmapFactory.Options().apply { inScaled = false })?.takeIf { it.width in 16..512 && it.height in 16..512 }
    } catch (e: Exception) {
        null
    }

    companion object {
        const val MAX = 200_000
        private fun file(context: Context) = AtomicFile(File(context.filesDir, "widget-look.json"))

        fun load(context: Context): WidgetLook? = try {
            WidgetLook(JSONObject(String(file(context).readFully(), Charsets.UTF_8)))
        } catch (e: Exception) {
            null
        }

        fun save(context: Context, json: String) {
            JSONObject(json) // throws when it isn't JSON, before anything is replaced
            val f = file(context)
            val s = f.startWrite()
            try {
                s.write(json.toByteArray(Charsets.UTF_8))
                f.finishWrite(s)
            } catch (e: Exception) {
                f.failWrite(s)
                throw e
            }
        }
    }
}
