package app.emberstreak

import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.pm.PackageInfoCompat
import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Finds a newer APK in the project's GitHub releases, downloads it and hands it to Android.
 * Only a published release counts. Android itself refuses a file that isn't signed with this app's key.
 */
class AppFile(private val context: Context) {
    data class Release(val build: Long, val url: String, val size: Long, val sha256: String?)

    private val installed: Long
        get() = PackageInfoCompat.getLongVersionCode(context.packageManager.getPackageInfo(context.packageName, 0))

    /** The newest published release, when it is newer than this app. */
    fun latest(): Release? {
        val c = open(LATEST, "application/vnd.github+json")
        try {
            if (c.responseCode == 404) return null
            if (c.responseCode != 200) throw IOException("GitHub answered ${c.responseCode}")
            val text = c.inputStream.bufferedReader().use { it.readText() }
            return parse(text)?.takeIf { it.build > installed }
        } finally {
            c.disconnect()
        }
    }

    /** Whether the person allowed this app to install app files. */
    fun allowed(): Boolean = context.packageManager.canRequestPackageInstalls()

    fun allowIntent(): Intent = Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + context.packageName))

    fun download(rel: Release, progress: (Int) -> Unit): File {
        val dir = File(context.cacheDir, "update")
        dir.deleteRecursively()
        if (!dir.mkdirs()) throw IOException("no room for the download")
        val file = File(dir, "ember-streak-${rel.build}.apk")
        var c = open(rel.url, "application/octet-stream")
        var hops = 0
        while (c.responseCode in 300..399) {
            val next = URL(URL(c.url.toString()), c.getHeaderField("Location") ?: "")
            c.disconnect()
            if (++hops > 5 || !trusted(next.toString())) throw IOException("the download moved to an unknown place")
            c = open(next.toString(), "application/octet-stream")
        }
        try {
            if (c.responseCode != 200) throw IOException("GitHub answered ${c.responseCode}")
            val md = MessageDigest.getInstance("SHA-256")
            var total = 0L
            var last = 0
            c.inputStream.use { input ->
                file.outputStream().use { out ->
                    val buf = ByteArray(65536)
                    while (true) {
                        val n = input.read(buf)
                        if (n < 0) break
                        total += n
                        if (total > rel.size) throw IOException("the file is larger than expected")
                        out.write(buf, 0, n)
                        md.update(buf, 0, n)
                        val pct = (total * 100 / rel.size).toInt()
                        if (pct >= last + 4) {
                            last = pct
                            progress(pct)
                        }
                    }
                }
            }
            if (total != rel.size) throw IOException("the download stopped early")
            val sum = md.digest().joinToString("") { "%02x".format(it) }
            if (rel.sha256 != null && rel.sha256 != sum) throw IOException("the file arrived damaged")
        } finally {
            c.disconnect()
        }
        val info = context.packageManager.getPackageArchiveInfo(file.absolutePath, 0)
        if (info == null || info.packageName != context.packageName || PackageInfoCompat.getLongVersionCode(info) <= installed) {
            throw IOException("the file is not a newer Ember Streak")
        }
        return file
    }

    /** Android installs the file. It asks the person first, except when it trusts this app to update itself. */
    fun install(file: File, rel: Release) {
        val installer = context.packageManager.packageInstaller
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL)
        params.setAppPackageName(context.packageName)
        params.setSize(file.length())
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED)
        }
        val id = installer.createSession(params)
        try {
            installer.openSession(id).use { s ->
                s.openWrite("ember", 0, file.length()).use { out ->
                    file.inputStream().use { it.copyTo(out) }
                    s.fsync(out)
                }
                val flags = PendingIntent.FLAG_UPDATE_CURRENT or
                    (if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) PendingIntent.FLAG_MUTABLE else 0)
                val back = Intent(context, UpdateReceiver::class.java).setAction(UpdateReceiver.ACTION)
                UpdateNotice.prefs(context).edit().putLong("installing", rel.build).commit()
                s.commit(PendingIntent.getBroadcast(context, id, back, flags).intentSender)
            }
        } catch (e: Exception) {
            installer.abandonSession(id)
            throw e
        }
    }

    private fun open(url: String, accept: String): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.instanceFollowRedirects = false
        c.connectTimeout = 10000
        c.readTimeout = 30000
        c.setRequestProperty("Accept", accept)
        c.setRequestProperty("User-Agent", "EmberStreak")
        return c
    }

    companion object {
        private const val LATEST = "https://api.github.com/repos/yeremiaGW/ember-streak/releases/latest"
        private const val MAX_APK = 80L * 1024 * 1024
        private val TAG_RE = Regex("""^android-v(\d{1,9})$""")
        private val SHA_RE = Regex("""^sha256:([0-9a-f]{64})$""")

        /** Told by UpdateReceiver what Android said about the install, while the app is running. */
        @Volatile
        var listener: ((String, String?) -> Unit)? = null

        /** Downloads may only come from GitHub, over https. */
        fun trusted(url: String): Boolean = try {
            val u = URL(url)
            u.protocol == "https" && (u.host == "github.com" || u.host.endsWith(".githubusercontent.com"))
        } catch (e: Exception) {
            false
        }

        /** Reads GitHub's answer about a release, or null when it holds no usable app file. */
        fun parse(json: String): Release? {
            val o = JSONObject(json)
            val build = TAG_RE.find(o.optString("tag_name"))?.groupValues?.get(1)?.toLong() ?: return null
            if (o.optBoolean("draft") || o.optBoolean("prerelease")) return null
            val assets = o.optJSONArray("assets") ?: return null
            for (i in 0 until assets.length()) {
                val a = assets.getJSONObject(i)
                val url = a.optString("browser_download_url")
                val size = a.optLong("size")
                if (a.optString("name") == "ember-streak.apk" && trusted(url) && size in 1..MAX_APK) {
                    return Release(build, url, size, SHA_RE.find(a.optString("digest"))?.groupValues?.get(1))
                }
            }
            return null
        }
    }
}
