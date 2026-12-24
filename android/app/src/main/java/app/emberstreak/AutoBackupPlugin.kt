package app.emberstreak

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.util.Base64
import androidx.activity.result.ActivityResult
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.ActivityCallback
import com.getcapacitor.annotation.CapacitorPlugin
import java.util.concurrent.Executors

/** Lets the page keep its backups up to date by itself, see [BackupStore]. The page decides when there is something new. */
@CapacitorPlugin(name = "AutoBackup")
class AutoBackupPlugin : Plugin() {
    // one at a time, and the page never waits for a slow place such as Drive
    private val io = Executors.newSingleThreadExecutor()
    private val store by lazy { BackupStore(context) }

    /** {data: the backup text as base64, name: "ember-streak-backup-2026-12-24.json"} saves it everywhere and answers with status. */
    @PluginMethod
    fun save(call: PluginCall) {
        val data = call.getString("data")
        if (data == null || data.length > ShareCardPlugin.MAX_BASE64) {
            call.reject("data must be the backup as base64, at most about 6 MB")
            return
        }
        val name = ShareCardPlugin.safeName(call.getString("name"), "json", "")
        if (!NAME_RE.matches(name)) {
            call.reject("name must be ember-streak-backup-YYYY-MM-DD.json")
            return
        }
        run(call) {
            val bytes = Base64.decode(data, Base64.DEFAULT)
            require(ShareCardPlugin.isJson(bytes)) { "data is not a backup" }
            json(store.save(bytes, name))
        }
    }

    /** {own, phone: {title, file, at, error}, files, chosen: the same or null}. Times are in milliseconds, 0 means never. */
    @PluginMethod
    fun status(call: PluginCall) = run(call) { json(store.status()) }

    /** {copies: [{id, name, at, size}]}, newest first. */
    @PluginMethod
    fun copies(call: PluginCall) = run(call) {
        JSObject().put("copies", JSArray().apply {
            store.copies().forEach { put(JSObject().put("id", it.id).put("name", it.name).put("at", it.at).put("size", it.size)) }
        })
    }

    /** {id} gives {data: the copy as base64}. */
    @PluginMethod
    fun read(call: PluginCall) = run(call) {
        JSObject().put("data", Base64.encodeToString(store.read(call.getString("id") ?: "own"), Base64.NO_WRAP))
    }

    /** Opens Android's "save as" window. The file made there is kept up to date from then on. Call save first. */
    @PluginMethod
    fun choose(call: PluginCall) {
        val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = "application/json"
            putExtra(Intent.EXTRA_TITLE, "ember-streak-backup.json")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
        }
        try {
            startActivityForResult(call, intent, "chosen")
        } catch (e: ActivityNotFoundException) {
            call.reject("This phone has no window to save files")
        }
    }

    @ActivityCallback
    private fun chosen(call: PluginCall?, result: ActivityResult) {
        if (call == null) return
        val uri = result.data?.data
        if (result.resultCode != Activity.RESULT_OK || uri == null) {
            call.resolve(json(store.status()).put("cancelled", true))
            return
        }
        run(call) { json(store.choose(uri)) }
    }

    /** Stops updating the chosen file and leaves it where it is. */
    @PluginMethod
    fun forget(call: PluginCall) = run(call) { json(store.forget()) }

    /** Someone starts from zero although an older copy exists: {day: "2026-12-24"} keeps that copy out of the way. */
    @PluginMethod
    fun setAside(call: PluginCall) = run(call) {
        val day = call.getString("day") ?: ""
        require(DAY_RE.matches(day)) { "day must be YYYY-MM-DD" }
        json(store.setAside(day))
    }

    private fun run(call: PluginCall, work: () -> JSObject) {
        io.execute {
            try {
                call.resolve(work())
            } catch (e: Exception) {
                call.reject(e.message ?: "It didn’t work", e)
            }
        }
    }

    private fun json(s: BackupStore.Status) = JSObject()
        .put("own", s.own)
        .put("phone", s.phone?.let { json(it) } ?: JSObject.NULL)
        .put("files", s.files)
        .put("chosen", s.chosen?.let { json(it) } ?: JSObject.NULL)

    private fun json(p: BackupStore.Place) = JSObject().put("title", p.title).put("file", p.file).put("at", p.at).put("error", p.error ?: JSObject.NULL)

    companion object {
        private val DAY_RE = Regex("\\d{4}-\\d{2}-\\d{2}")
        private val NAME_RE = Regex("ember-streak-backup-\\d{4}-\\d{2}-\\d{2}\\.json")
    }
}
