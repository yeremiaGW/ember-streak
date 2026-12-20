package app.emberstreak

import android.content.Context
import android.content.SharedPreferences
import android.os.SystemClock
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Keeps the app's screens up to date without installing a new APK.
 *
 * The published website lists its version and files in sw.js. When that version is newer than the
 * one this app shows, the files are downloaded into the app's private storage and Capacitor serves
 * them from there instead of the copy bundled in the APK. The address the page runs on does not
 * change, so everything saved on the phone stays. Installing a new APK goes back to its bundled copy.
 *
 * Only the web files update this way. Changes to this Kotlin code still need a new APK.
 */
@CapacitorPlugin(name = "LiveUpdate")
class LiveUpdatePlugin : Plugin() {
    private val io = Executors.newSingleThreadExecutor()
    @Volatile private var lastCheck = 0L
    @Volatile private var checkedAt = 0L
    @Volatile private var lastError: String? = null

    private val root: File get() = File(context.filesDir, "liveweb")
    private val own: SharedPreferences get() = context.getSharedPreferences("LiveUpdate", Context.MODE_PRIVATE)

    /** Capacitor reads this at start-up to decide which folder to serve (and clears it after a new APK). */
    private val cap: SharedPreferences get() = context.getSharedPreferences(CAP_PREFS, Context.MODE_PRIVATE)

    override fun load() {
        try {
            guardStart()
        } catch (e: Exception) {
            lastError = e.message
        }
        checkAsync(null)
    }

    override fun handleOnResume() {
        super.handleOnResume()
        if (SystemClock.elapsedRealtime() - lastCheck > RECHECK_MS) checkAsync(null)
    }

    /**
     * Safety net: if a downloaded version starts several times without its page ever calling
     * status(), it is treated as broken. The app goes back to the bundled copy and skips that
     * version; a later version from the website is still picked up.
     */
    private fun guardStart() {
        val path = cap.getString(CAP_PATH, "") ?: ""
        if (path.isEmpty() || !File(path).isDirectory) return
        val tries = if (own.getString("triesDir", "") == path) own.getInt("tries", 0) + 1 else 1
        if (tries > MAX_TRIES) {
            cap.edit().putString(CAP_PATH, "").commit()
            own.edit().putString("bad", versionIn(File(path))).putInt("tries", 0).putString("triesDir", "").commit()
        } else {
            own.edit().putString("triesDir", path).putInt("tries", tries).commit()
        }
    }

    private fun versionOf(sw: String?): String? = VERSION_RE.find(sw ?: "")?.groupValues?.get(1)

    private fun num(version: String?): Int = NUM_RE.find(version ?: "")?.groupValues?.get(1)?.toIntOrNull() ?: -1

    private fun versionIn(dir: File): String? = try {
        versionOf(File(dir, "sw.js").readText())
    } catch (e: Exception) {
        null
    }

    private fun bundledVersion(): String? = try {
        versionOf(context.assets.open("public/sw.js").bufferedReader().use { it.readText() })
    } catch (e: Exception) {
        null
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

    private fun servedVersion(): String? = servedDir()?.let { versionIn(it) } ?: bundledVersion()

    /** A downloaded folder that is newer than what the page shows and waits for a reload. */
    private fun pendingDir(): File? {
        val path = cap.getString(CAP_PATH, "") ?: ""
        if (path.isEmpty()) return null
        val dir = File(path)
        if (!File(dir, "index.html").isFile) return null
        if (servedDir()?.canonicalPath == dir.canonicalPath) return null
        return if (num(versionIn(dir)) > num(servedVersion())) dir else null
    }

    private fun state(): JSObject {
        val r = JSObject()
        r.put("version", servedVersion() ?: "")
        r.put("bundled", bundledVersion() ?: "")
        r.put("live", servedDir() != null)
        r.put("pending", pendingDir()?.let { versionIn(it) } ?: "")
        r.put("checkedAt", checkedAt)
        r.put("error", lastError ?: "")
        return r
    }

    private fun checkAsync(call: PluginCall?) {
        lastCheck = SystemClock.elapsedRealtime()
        io.execute {
            try {
                sync()
                checkedAt = System.currentTimeMillis()
                lastError = null
            } catch (e: Exception) {
                lastError = e.message ?: e.javaClass.simpleName
            }
            try {
                call?.resolve(state())
            } catch (e: Exception) {
                call?.reject(e.message ?: "Update check failed")
            }
        }
    }

    private fun sync() {
        val sw = fetchText(BASE + "sw.js?t=" + System.currentTimeMillis())
        val latest = versionOf(sw) ?: throw IOException("The website did not give a version")
        if (!NAME_RE.matches(latest)) throw IOException("Unexpected version name")
        val have = maxOf(num(servedVersion()), pendingDir()?.let { num(versionIn(it)) } ?: -1)
        if (num(latest) > have && latest != own.getString("bad", "")) {
            download(latest, sw)
            val data = JSObject()
            data.put("version", latest)
            notifyListeners("ready", data, true)
        }
        cleanup()
    }

    private fun download(version: String, sw: String) {
        val list = FILES_RE.find(sw)?.groupValues?.get(1) ?: throw IOException("The website did not list its files")
        val files = FILE_RE.findAll(list).map { it.groupValues[1] }
            .filter { it.isNotEmpty() && it != "sw.js" && SAFE_RE.matches(it) && !it.contains("..") }
            .distinct().toList()
        if ("index.html" !in files) throw IOException("The website did not list its page")

        val tmp = File(root, "tmp-$version")
        tmp.deleteRecursively()
        if (!tmp.mkdirs()) throw IOException("Could not make room for the update")
        try {
            for (f in files) fetchTo(BASE + f + "?v=" + version, File(tmp, f))
            File(tmp, "sw.js").writeText(sw)
            val html = File(tmp, "index.html").readText()
            if (html.length < 20000 || !html.contains("</html>") || !html.contains("Ember Streak")) {
                throw IOException("The downloaded page looks incomplete")
            }
            val dir = File(root, version)
            dir.deleteRecursively()
            if (!tmp.renameTo(dir)) throw IOException("Could not save the update")
            cap.edit().putString(CAP_PATH, dir.absolutePath).commit()
        } finally {
            tmp.deleteRecursively()
        }
    }

    /** Removes downloaded folders that are neither on screen nor waiting to be shown. */
    private fun cleanup() {
        val keep = setOfNotNull(
            servedDir()?.canonicalPath,
            (cap.getString(CAP_PATH, "") ?: "").takeIf { it.isNotEmpty() }?.let { File(it).canonicalPath }
        )
        root.listFiles()?.forEach { if (it.canonicalPath !in keep) it.deleteRecursively() }
    }

    private fun open(url: String): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.instanceFollowRedirects = false
        c.useCaches = false
        c.connectTimeout = 10000
        c.readTimeout = 20000
        if (c.responseCode != 200) {
            val code = c.responseCode
            c.disconnect()
            throw IOException("The website answered $code")
        }
        return c
    }

    private fun fetchText(url: String): String {
        val c = open(url)
        try {
            val text = c.inputStream.bufferedReader().use { it.readText() }
            if (text.length > 100000) throw IOException("Unexpected answer from the website")
            return text
        } finally {
            c.disconnect()
        }
    }

    private fun fetchTo(url: String, target: File) {
        val c = open(url)
        try {
            target.parentFile?.mkdirs()
            var total = 0L
            c.inputStream.use { input ->
                target.outputStream().use { out ->
                    val buf = ByteArray(16384)
                    while (true) {
                        val n = input.read(buf)
                        if (n < 0) break
                        total += n
                        if (total > MAX_FILE) throw IOException("A file is larger than expected")
                        out.write(buf, 0, n)
                    }
                }
            }
            val expected = c.contentLengthLong
            if (total == 0L || (expected > 0 && c.contentEncoding == null && expected != total)) {
                throw IOException("A file did not download completely")
            }
        } finally {
            c.disconnect()
        }
    }

    /** Tells the page which version it shows and whether a newer one is waiting. */
    @PluginMethod
    fun status(call: PluginCall) {
        // The page is running, so the version on screen works.
        if (own.getInt("tries", 0) != 0) own.edit().putInt("tries", 0).apply()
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
            pendingDir()
        } catch (e: Exception) {
            null
        }
        val r = JSObject()
        r.put("applied", dir != null)
        call.resolve(r)
        if (dir != null) activity.runOnUiThread { bridge.setServerBasePath(dir.absolutePath) }
    }

    companion object {
        private const val BASE = "https://yeremiagw.github.io/ember-streak/"
        private const val CAP_PREFS = "CapWebViewSettings"
        private const val CAP_PATH = "serverBasePath"
        private const val RECHECK_MS = 30 * 60 * 1000L
        private const val MAX_TRIES = 3
        private const val MAX_FILE = 8L * 1024 * 1024
        private val VERSION_RE = Regex("""VERSION\s*=\s*'([^']+)'""")
        private val NUM_RE = Regex("""(\d+)$""")
        private val NAME_RE = Regex("""^[A-Za-z0-9._-]{1,40}$""")
        private val FILES_RE = Regex("""FILES\s*=\s*\[([^\]]*)]""")
        private val FILE_RE = Regex("""'\./([^']*)'""")
        private val SAFE_RE = Regex("""^[A-Za-z0-9._/-]+$""")
    }
}
