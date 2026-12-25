package app.emberstreak

import android.content.Context
import android.content.SharedPreferences
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/**
 * The app's screens as downloaded files. The published website lists its version and files in sw.js.
 * When that version is newer, the files go into the app's private storage and Capacitor serves them
 * from there instead of the copy bundled in the APK. The address the page runs on does not change,
 * so everything saved on the phone stays. Installing a new APK goes back to its bundled copy.
 * Files that have arrived are kept between tries: a download that was cut off goes on where it stopped.
 *
 * Used by the open app (LiveUpdatePlugin) and by the check that runs while it is closed (UpdateJob).
 * [served] is the downloaded folder on screen, or null while the page comes from the APK or the app is closed.
 */
class WebFiles(private val context: Context, private val base: String = BASE, private val served: () -> File? = { null }) {
    private val root: File get() = File(context.filesDir, "liveweb")
    val own: SharedPreferences get() = context.getSharedPreferences("LiveUpdate", Context.MODE_PRIVATE)

    /** Capacitor reads this at start-up to decide which folder to serve (and clears it after a new APK). */
    private val cap: SharedPreferences get() = context.getSharedPreferences(CAP_PREFS, Context.MODE_PRIVATE)
    private val capPath: String get() = cap.getString(CAP_PATH, "") ?: ""

    /**
     * Safety net: if a downloaded version starts several times without its page ever calling
     * status(), it is treated as broken. The app goes back to the bundled copy and skips that
     * version; a later version from the website is still picked up.
     */
    fun guardStart() {
        val path = capPath
        if (path.isEmpty() || !File(path).isDirectory) return
        val tries = if (own.getString("triesDir", "") == path) own.getInt("tries", 0) + 1 else 1
        if (tries > MAX_TRIES) {
            cap.edit().putString(CAP_PATH, "").commit()
            own.edit().putString("bad", versionIn(File(path))).putInt("tries", 0).putString("triesDir", "").commit()
        } else {
            own.edit().putString("triesDir", path).putInt("tries", tries).commit()
        }
    }

    /** The page is running: its version works, and it is the one the person sees. */
    fun shown() {
        val e = own.edit().putString("shown", servedVersion() ?: "").putString("shownDir", served()?.canonicalPath ?: "")
        if (own.getInt("tries", 0) != 0) e.putInt("tries", 0)
        e.apply()
    }

    private fun versionIn(dir: File): String? = try {
        versionOf(File(dir, "sw.js").readText())
    } catch (e: Exception) {
        null
    }

    fun bundledVersion(): String? = try {
        versionOf(context.assets.open("public/sw.js").bufferedReader().use { it.readText() })
    } catch (e: Exception) {
        null
    }

    fun servedVersion(): String? = served()?.let { versionIn(it) } ?: bundledVersion()

    /** The version the person saw last. A new APK can bring a newer one without having been opened yet. */
    fun lastSeen(): Int = maxOf(number(own.getString("shown", "")), number(bundledVersion()))

    /** A downloaded folder that is newer than what the page shows and waits for a reload. */
    fun pendingDir(): File? {
        val dir = nextDir() ?: return null
        if (served()?.canonicalPath == dir.canonicalPath) return null
        return if (number(versionIn(dir)) > number(servedVersion())) dir else null
    }

    /** The downloaded folder the next start will show, if there is one. */
    private fun nextDir(): File? = capPath.takeIf { it.isNotEmpty() }?.let { File(it) }?.takeIf { File(it, "index.html").isFile }

    fun nextVersion(): String? = nextDir()?.let { versionIn(it) }

    fun nextNotes(): List<String> = nextDir()?.let {
        try {
            notesIn(File(it, "sw.js").readText())
        } catch (e: Exception) {
            null
        }
    } ?: emptyList()

    /** Asks the website for its version and downloads it when it is newer. Returns that version, or null when there is nothing new. */
    fun sync(): String? = synchronized(LOCK) {
        val sw = fetchText(base + "sw.js?t=" + System.currentTimeMillis())
        val latest = versionOf(sw) ?: throw IOException("The website did not give a version")
        if (!NAME_RE.matches(latest)) throw IOException("Unexpected version name")
        val have = maxOf(number(servedVersion()), number(nextVersion()))
        val new = number(latest) > have && latest != own.getString("bad", "")
        if (new) download(latest, sw)
        cleanup()
        if (new) latest else null
    }

    private fun download(version: String, sw: String) {
        val files = filesIn(sw) ?: throw IOException("The website did not list its files")
        if ("index.html" !in files) throw IOException("The website did not list its page")

        val part = File(root, PART + version)
        root.listFiles()?.forEach { if (it.name.startsWith(PART) && it != part) it.deleteRecursively() }
        if (!part.isDirectory && !part.mkdirs()) throw IOException("Could not make room for the update")
        for (f in files) {
            val target = File(part, f)
            if (!target.isFile) fetchTo(base + f + "?v=" + version, target)
        }
        val html = File(part, "index.html").readText()
        if (html.length < 20000 || !html.contains("</html>") || !html.contains("Ember Streak")) {
            part.deleteRecursively()
            throw IOException("The downloaded page looks incomplete")
        }
        File(part, "sw.js").writeText(sw)
        val dir = File(root, version)
        dir.deleteRecursively()
        if (!part.renameTo(dir)) throw IOException("Could not save the update")
        cap.edit().putString(CAP_PATH, dir.absolutePath).commit()
    }

    /** Removes downloaded folders that are neither on screen (now or when the page last ran) nor waiting to be shown. */
    private fun cleanup() {
        val keep = setOfNotNull(
            served()?.canonicalPath,
            own.getString("shownDir", "")?.takeIf { it.isNotEmpty() },
            capPath.takeIf { it.isNotEmpty() }?.let { File(it).canonicalPath }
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

    /** The file only gets its own name once all of it is there. */
    private fun fetchTo(url: String, target: File) {
        val c = open(url)
        val tmp = File(target.path + ".tmp")
        try {
            target.parentFile?.mkdirs()
            var total = 0L
            c.inputStream.use { input ->
                tmp.outputStream().use { out ->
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
            if (!tmp.renameTo(target)) throw IOException("Could not save a file")
        } finally {
            tmp.delete()
            c.disconnect()
        }
    }

    companion object {
        private val LOCK = Any()
        private const val BASE = "https://yeremiagw.github.io/ember-streak/"
        private const val PART = "part-"
        private const val CAP_PREFS = "CapWebViewSettings"
        private const val CAP_PATH = "serverBasePath"
        private const val MAX_TRIES = 3
        private const val MAX_FILE = 8L * 1024 * 1024
        private val VERSION_RE = Regex("""VERSION\s*=\s*'([^']+)'""")
        private val NUM_RE = Regex("""(\d+)$""")
        private val NAME_RE = Regex("""^[A-Za-z0-9._-]{1,40}$""")
        private val FILES_RE = Regex("""FILES\s*=\s*\[([^\]]*)]""")
        private val FILE_RE = Regex("""'\./([^']*)'""")
        private val SAFE_RE = Regex("""^[A-Za-z0-9._/-]+$""")
        private val NOTES_RE = Regex("""NOTES\s*=\s*\[([\s\S]*?)];""")
        private val NOTE_RE = Regex("""'((?:[^'\\]|\\.)*)'""")

        fun versionOf(sw: String?): String? = VERSION_RE.find(sw ?: "")?.groupValues?.get(1)

        /** What people see for that number: 0.29.0 for 29, and since then 0.29.1 for 291. */
        fun label(n: Int): String = if (n < 100) "0.$n.0" else "${n / 1000}.${n % 1000 / 10}.${n % 10}"

        /** The number a version name ends with: 20 for ember-v20, -1 when there is none. */
        fun number(version: String?): Int = NUM_RE.find(version ?: "")?.groupValues?.get(1)?.toIntOrNull() ?: -1

        fun filesIn(sw: String): List<String>? = FILES_RE.find(sw)?.groupValues?.get(1)?.let { list ->
            FILE_RE.findAll(list).map { it.groupValues[1] }
                .filter { it.isNotEmpty() && it != "sw.js" && SAFE_RE.matches(it) && !it.contains("..") }
                .distinct().toList()
        }

        /** The short lines sw.js gives about its version, for the pop-up and the notification. */
        fun notesIn(sw: String): List<String> = NOTES_RE.find(sw)?.groupValues?.get(1)?.let { list ->
            NOTE_RE.findAll(list).map { it.groupValues[1].replace(Regex("""\\(.)"""), "$1").take(120) }.take(5).toList()
        } ?: emptyList()
    }
}
