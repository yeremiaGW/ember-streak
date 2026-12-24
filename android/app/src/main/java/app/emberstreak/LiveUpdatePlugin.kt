package app.emberstreak

import android.content.Intent
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File
import java.util.concurrent.Executors

/**
 * Keeps the app up to date, for the page's update pop-up.
 *
 * Screens: WebFiles downloads new website files, and reload() shows them without installing anything.
 * A look that failed is tried again soon while the app is open, and as soon as it is opened again.
 * App file: AppFile finds a newer APK on GitHub and hands it to Android, for changes to this Kotlin code.
 * UpdateJob looks for both while the app is closed and posts a notification.
 */
@CapacitorPlugin(name = "LiveUpdate")
class LiveUpdatePlugin : Plugin() {
    private val io = Executors.newSingleThreadExecutor()
    @Volatile private var lastCheck = 0L
    @Volatile private var checkedAt = 0L
    @Volatile private var lastError: String? = null
    @Volatile private var installAfterResume = false
    @Volatile private var installing = false
    private val main = Handler(Looper.getMainLooper())
    @Volatile private var failed = 0
    private val web by lazy { WebFiles(context) { servedDir() } }
    private val app by lazy { AppFile(context) }

    override fun load() {
        try {
            web.guardStart()
        } catch (e: Exception) {
            lastError = e.message
        }
        AppFile.listener = { state, message -> install(state, message = message) }
        UpdateJob.schedule(context)
        checkAsync(null)
    }

    override fun handleOnStart() {
        super.handleOnStart()
        visible = true
    }

    override fun handleOnStop() {
        visible = false
        super.handleOnStop()
    }

    override fun handleOnResume() {
        super.handleOnResume()
        UpdateNotice.clear(context)
        if (installAfterResume) {
            installAfterResume = false
            if (app.allowed()) startInstall()
        }
        if (lastCheck == 0L || SystemClock.elapsedRealtime() - lastCheck > RECHECK_MS) checkAsync(null)
    }

    override fun handleOnDestroy() {
        visible = false
        main.removeCallbacksAndMessages(null)
        AppFile.listener = null
        super.handleOnDestroy()
    }

    /** The update notification was tapped while the app was still running. A fresh start shows the new files by itself. */
    override fun handleOnNewIntent(intent: Intent) {
        super.handleOnNewIntent(intent)
        if (intent.getBooleanExtra(UpdateNotice.EXTRA, false)) notifyListeners("open", JSObject(), true)
    }

    /** The downloaded folder the page is running from, or null while it runs from the APK. */
    private fun servedDir(): File? {
        val base: String? = try {
            bridge.serverBasePath
        } catch (e: Exception) {
            null
        }
        if (base.isNullOrEmpty()) return null
        val dir = File(base)
        return if (dir.isAbsolute && File(dir, "sw.js").isFile) dir else null
    }

    private fun state(): JSObject {
        val r = JSObject()
        val pending = web.pendingDir() != null
        r.put("version", web.servedVersion() ?: "")
        r.put("bundled", web.bundledVersion() ?: "")
        r.put("live", servedDir() != null)
        r.put("pending", if (pending) web.nextVersion() ?: "" else "")
        r.put("notes", JSArray(if (pending) web.nextNotes() else emptyList<String>()))
        r.put("checkedAt", checkedAt)
        r.put("error", lastError ?: "")
        return r
    }

    private fun checkAsync(call: PluginCall?) {
        lastCheck = SystemClock.elapsedRealtime()
        io.execute {
            try {
                val new = web.sync()
                if (new != null) {
                    val data = JSObject()
                    data.put("version", new)
                    notifyListeners("ready", data, true)
                }
                checkedAt = System.currentTimeMillis()
                lastError = null
                failed = 0
            } catch (e: Exception) {
                lastError = e.message ?: e.javaClass.simpleName
                retry()
            }
            try {
                call?.resolve(state())
            } catch (e: Exception) {
                call?.reject(e.message ?: "Update check failed")
            }
        }
    }

    /** No connection, or it broke off. What has arrived is kept, so every try gets further. */
    private fun retry() {
        lastCheck = 0L
        val wait = RETRY_MS[minOf(failed++, RETRY_MS.size - 1)]
        main.removeCallbacksAndMessages(null)
        main.postDelayed({ if (visible) checkAsync(null) }, wait)
    }

    /** Tells the page which version it shows and whether a newer one is waiting. */
    @PluginMethod
    fun status(call: PluginCall) {
        web.shown()
        call.resolve(state())
    }

    /** Asks the website for a newer version now and downloads it if there is one. */
    @PluginMethod
    fun check(call: PluginCall) {
        checkAsync(call)
    }

    /** Reloads the page from the downloaded version, if one is waiting. */
    @PluginMethod
    fun reload(call: PluginCall) {
        val dir = try {
            web.pendingDir()
        } catch (e: Exception) {
            null
        }
        val r = JSObject()
        r.put("applied", dir != null)
        call.resolve(r)
        if (dir != null) activity.runOnUiThread { bridge.setServerBasePath(dir.absolutePath) }
    }

    /** Whether GitHub has a newer app file than the one installed. */
    @PluginMethod
    fun release(call: PluginCall) {
        io.execute {
            try {
                val rel = app.latest()
                val r = JSObject()
                r.put("newer", rel != null)
                if (rel != null) {
                    r.put("build", rel.build)
                    r.put("size", rel.size)
                }
                call.resolve(r)
            } catch (e: Exception) {
                call.reject(e.message ?: "Could not look for an app file")
            }
        }
    }

    /**
     * Downloads the newer app file and hands it to Android. The page follows along through "install" events.
     * Android wants the person to allow this app as a source once: that settings page opens, and the install
     * carries on when they come back.
     */
    @PluginMethod
    fun install(call: PluginCall) {
        val r = JSObject()
        if (!app.allowed()) {
            installAfterResume = true
            r.put("need", "permission")
            call.resolve(r)
            activity.runOnUiThread {
                try {
                    activity.startActivity(app.allowIntent())
                } catch (e: Exception) {
                    installAfterResume = false
                    install("failed", message = "Allow Ember Streak as a source in the Android settings")
                }
            }
            return
        }
        startInstall()
        call.resolve(r)
    }

    private fun startInstall() {
        if (installing) return
        installing = true
        install("download", 0)
        io.execute {
            try {
                val rel = app.latest() ?: throw java.io.IOException("This is the newest app file already")
                app.install(app.download(rel) { install("download", it) }, rel)
            } catch (e: Exception) {
                install("failed", message = e.message ?: "unknown error")
            } finally {
                installing = false
            }
        }
    }

    private fun install(state: String, pct: Int = 0, message: String? = null) {
        val data = JSObject()
        data.put("state", state)
        data.put("pct", pct)
        if (message != null) data.put("message", message)
        notifyListeners("install", data)
    }

    /** Reads, and with "on" sets, whether updates found while the app is closed are announced. */
    @PluginMethod
    fun notify(call: PluginCall) {
        call.getBoolean("on")?.let { UpdateNotice.setOn(context, it) }
        val r = JSObject()
        r.put("on", UpdateNotice.isOn(context))
        call.resolve(r)
    }

    /** Sends the app to the background, as Back does on its own. The page has asked the person before (see MainActivity). */
    @PluginMethod
    fun leave(call: PluginCall) {
        call.resolve()
        activity.runOnUiThread { activity.moveTaskToBack(true) }
    }

    companion object {
        private const val RECHECK_MS = 30 * 60 * 1000L
        private val RETRY_MS = longArrayOf(15_000L, 45_000L, 120_000L, 300_000L)

        /** True while the app is on screen: the page tells about updates itself then. */
        @Volatile
        var visible = false
    }
}
