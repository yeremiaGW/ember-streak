package app.emberstreak

import android.content.ClipData
import android.content.Intent
import android.os.Build
import android.util.Base64
import androidx.core.content.FileProvider
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File

/** Sends a file the web page made (a share card picture or video, or a backup) to Android's share sheet, or a picture to the gallery. */
@CapacitorPlugin(name = "ShareCard")
class ShareCardPlugin : Plugin() {
    /** Takes {data: a PNG as base64, name: a file name, text: an optional message} and opens the share sheet. */
    @PluginMethod
    fun image(call: PluginCall) = send(call, "image/png", "png", "ember-streak.png") { isPng(it) }

    /** The same for a video: {data: an MP4 or WebM as base64, name, text}. */
    @PluginMethod
    fun video(call: PluginCall) {
        val webm = call.getString("name")?.endsWith(".webm") == true
        if (webm) send(call, "video/webm", "webm", "ember-streak.webm") { isWebm(it) }
        else send(call, "video/mp4", "mp4", "ember-streak.mp4") { isMp4(it) }
    }

    /** A backup: {data: the JSON text as base64, name}. The share sheet offers Drive, Files and other places to keep it. */
    @PluginMethod
    fun file(call: PluginCall) = send(call, "application/json", "json", "ember-streak-backup.json") { isJson(it) }

    /** Puts a picture into the gallery: {data: a PNG as base64, name}. Before Android 10 that needs a permission, so the page uses the share sheet there. */
    @PluginMethod
    fun gallery(call: PluginCall) {
        val data = call.getString("data")
        if (Build.VERSION.SDK_INT < 29) {
            call.reject("Saving to the gallery needs Android 10", "OLD_ANDROID")
            return
        }
        if (data == null || data.length > MAX_BASE64) {
            call.reject("data must be a file as base64, at most about 6 MB")
            return
        }
        try {
            val png = Base64.decode(data, Base64.DEFAULT)
            if (!isPng(png)) {
                call.reject("data is not a png file")
                return
            }
            Gallery.save(context, safeName(call.getString("name")), png)
            call.resolve()
        } catch (e: Exception) {
            call.reject("Could not save the picture", e)
        }
    }

    private fun send(call: PluginCall, mime: String, ext: String, fallback: String, valid: (ByteArray) -> Boolean) {
        val data = call.getString("data")
        if (data == null || data.length > MAX_BASE64) {
            call.reject("data must be a file as base64, at most about 6 MB")
            return
        }
        try {
            val bytes = Base64.decode(data, Base64.DEFAULT)
            if (!valid(bytes)) {
                call.reject("data is not a $ext file")
                return
            }
            // One folder in the app's cache, emptied each time, so old cards don't pile up.
            val dir = File(context.cacheDir, "share")
            dir.mkdirs()
            dir.listFiles()?.forEach { it.delete() }
            val file = File(dir, safeName(call.getString("name"), ext, fallback))
            file.writeBytes(bytes)
            val uri = FileProvider.getUriForFile(context, context.packageName + ".fileprovider", file)
            val intent = Intent(Intent.ACTION_SEND).apply {
                type = mime
                putExtra(Intent.EXTRA_STREAM, uri)
                val text = call.getString("text")
                if (!text.isNullOrEmpty()) putExtra(Intent.EXTRA_TEXT, text)
                clipData = ClipData.newRawUri(null, uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            activity.startActivity(Intent.createChooser(intent, null))
            call.resolve()
        } catch (e: Exception) {
            call.reject("Could not share the file", e)
        }
    }

    companion object {
        /** About 6 MB of file; a card video is about 1 MB. */
        const val MAX_BASE64 = 8_000_000

        fun isPng(b: ByteArray): Boolean =
            b.size > 8 && b[0] == 0x89.toByte() && b[1] == 'P'.code.toByte() && b[2] == 'N'.code.toByte() && b[3] == 'G'.code.toByte()

        /** MP4 files carry "ftyp" at bytes 4 to 7. */
        fun isMp4(b: ByteArray): Boolean =
            b.size > 12 && b[4] == 'f'.code.toByte() && b[5] == 't'.code.toByte() && b[6] == 'y'.code.toByte() && b[7] == 'p'.code.toByte()

        /** WebM files start with the EBML marker 1A 45 DF A3. */
        fun isWebm(b: ByteArray): Boolean =
            b.size > 4 && b[0] == 0x1A.toByte() && b[1] == 0x45.toByte() && b[2] == 0xDF.toByte() && b[3] == 0xA3.toByte()

        /** A backup is one JSON object. */
        fun isJson(b: ByteArray): Boolean = b.size > 1 && b[0] == '{'.code.toByte() && b[b.size - 1] == '}'.code.toByte()

        /** Keeps letters, digits, dots and dashes of the suggested name, and makes sure it ends in the right extension. */
        fun safeName(name: String?, ext: String = "png", fallback: String = "ember-streak.png"): String {
            val base = (name ?: "").replace(Regex("[^A-Za-z0-9._-]"), "").trimStart('.').take(60)
            return if (base.endsWith(".$ext") && base.length > ext.length + 1) base else fallback
        }
    }
}
