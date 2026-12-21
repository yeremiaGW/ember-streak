package app.emberstreak

import android.content.ClipData
import android.content.Intent
import android.util.Base64
import androidx.core.content.FileProvider
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File

/** Sends a picture the web page drew (the share card) to Android's share sheet. */
@CapacitorPlugin(name = "ShareCard")
class ShareCardPlugin : Plugin() {
    /** Takes {data: a PNG as base64, name: a file name, text: an optional message} and opens the share sheet. */
    @PluginMethod
    fun image(call: PluginCall) {
        val data = call.getString("data")
        if (data == null || data.length > MAX_BASE64) {
            call.reject("data must be a PNG as base64")
            return
        }
        try {
            val bytes = Base64.decode(data, Base64.DEFAULT)
            if (!isPng(bytes)) {
                call.reject("data is not a PNG")
                return
            }
            // One folder in the app's cache, emptied each time, so old cards don't pile up.
            val dir = File(context.cacheDir, "share")
            dir.mkdirs()
            dir.listFiles()?.forEach { it.delete() }
            val file = File(dir, safeName(call.getString("name")))
            file.writeBytes(bytes)
            val uri = FileProvider.getUriForFile(context, context.packageName + ".fileprovider", file)
            val send = Intent(Intent.ACTION_SEND).apply {
                type = "image/png"
                putExtra(Intent.EXTRA_STREAM, uri)
                val text = call.getString("text")
                if (!text.isNullOrEmpty()) putExtra(Intent.EXTRA_TEXT, text)
                clipData = ClipData.newRawUri(null, uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            activity.startActivity(Intent.createChooser(send, null))
            call.resolve()
        } catch (e: Exception) {
            call.reject("Could not share the picture", e)
        }
    }

    companion object {
        /** About 4 MB of picture; the card is far smaller. */
        const val MAX_BASE64 = 6_000_000

        fun isPng(b: ByteArray): Boolean =
            b.size > 8 && b[0] == 0x89.toByte() && b[1] == 'P'.code.toByte() && b[2] == 'N'.code.toByte() && b[3] == 'G'.code.toByte()

        /** Keeps letters, digits, dots and dashes of the suggested name, and makes sure it ends in .png. */
        fun safeName(name: String?): String {
            val base = (name ?: "").replace(Regex("[^A-Za-z0-9._-]"), "").trimStart('.').take(60)
            return if (base.endsWith(".png") && base.length > 4) base else "ember-streak.png"
        }
    }
}
