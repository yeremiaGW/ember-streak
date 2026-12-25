package app.emberstreak

import android.Manifest
import android.app.Application
import android.app.NotificationManager
import android.app.job.JobScheduler
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config
import java.io.File

/** Updates: what is read from the website and GitHub, when a notification is posted, and that the job is planned. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class UpdateTest {
    private val ctx: Application get() = RuntimeEnvironment.getApplication()
    private val notes get() = shadowOf(ctx.getSystemService(NotificationManager::class.java)).allNotifications

    private val sw = """
        const VERSION = 'ember-v21';
        const NOTES = [
          'A first thing',
          'Ember\'s second thing'
        ];
        const FILES = ['./', './index.html', './icons/icon-192.png', './../secret', './sw.js'];
    """.trimIndent()

    @Before
    fun offScreen() {
        LiveUpdatePlugin.visible = false
    }

    @Test
    fun theWebsiteFileIsRead() {
        assertEquals("ember-v21", WebFiles.versionOf(sw))
        assertEquals(21, WebFiles.number("ember-v21"))
        assertEquals(291, WebFiles.number("ember-v291"))
        assertEquals("0.29.0", WebFiles.label(29))
        assertEquals("0.29.1", WebFiles.label(291))
        assertEquals("0.30.0", WebFiles.label(300))
        assertEquals("1.0.0", WebFiles.label(1000))
        assertEquals(-1, WebFiles.number(null))
        assertEquals(listOf("index.html", "icons/icon-192.png"), WebFiles.filesIn(sw))
        assertEquals(listOf("A first thing", "Ember's second thing"), WebFiles.notesIn(sw))
        assertEquals(emptyList<String>(), WebFiles.notesIn("const VERSION = 'ember-v19';"))
    }

    @Test
    fun aWaitingVersionIsFoundOnThePhone() {
        val dir = File(ctx.filesDir, "liveweb/ember-v9999").apply { mkdirs() }
        File(dir, "index.html").writeText("page")
        File(dir, "sw.js").writeText(sw.replace("v21", "v9999"))
        ctx.getSharedPreferences("CapWebViewSettings", Context.MODE_PRIVATE).edit().putString("serverBasePath", dir.absolutePath).commit()
        val web = WebFiles(ctx)
        assertEquals("ember-v9999", web.nextVersion())
        assertEquals(2, web.nextNotes().size)
        assertEquals(dir, web.pendingDir())
        assertNull(WebFiles(ctx) { dir }.pendingDir())
    }

    /** The website as it would be on a bad connection: the third file breaks off the first time it is asked for. */
    @Test
    fun aDownloadGoesOnWhereItStopped() {
        val asked = mutableListOf<String>()
        val cut = java.util.concurrent.atomic.AtomicBoolean(true)
        val page = "<html>Ember Streak" + "x".repeat(21000) + "</html>"
        val list = "const VERSION = 'ember-v9997';\nconst FILES = ['./', './index.html', './a.js', './b/c.webm', './d.js'];"
        val server = com.sun.net.httpserver.HttpServer.create(java.net.InetSocketAddress("127.0.0.1", 0), 0)
        server.createContext("/") { x ->
            val name = x.requestURI.path.removePrefix("/")
            val body = (when (name) { "sw.js" -> list; "index.html" -> page; else -> "file $name" }).toByteArray()
            synchronized(asked) { asked.add(name) }
            if (name == "b/c.webm" && cut.getAndSet(false)) {
                x.sendResponseHeaders(200, 5000L) // it promises more than it sends
                x.responseBody.write(body)
                x.close()
            } else {
                x.sendResponseHeaders(200, body.size.toLong())
                x.responseBody.use { it.write(body) }
            }
        }
        server.start()
        try {
            val web = WebFiles(ctx, "http://127.0.0.1:${server.address.port}/")
            assertTrue(runCatching { web.sync() }.isFailure)
            assertNull(web.pendingDir())
            assertEquals(listOf("sw.js", "index.html", "a.js", "b/c.webm"), asked)
            asked.clear()
            assertEquals("ember-v9997", web.sync())
            assertEquals(listOf("sw.js", "b/c.webm", "d.js"), asked) // the first two had arrived already
            val dir = web.pendingDir()!!
            assertEquals("file b/c.webm", File(dir, "b/c.webm").readText())
            assertEquals(5, dir.walkTopDown().count { it.isFile })
            assertNull(web.sync())
        } finally {
            server.stop(0)
        }
    }

    private fun release(tag: String = "android-v31", url: String = "https://github.com/a/b/releases/download/x/ember-streak.apk", extra: String = "") =
        """{"tag_name":"$tag","draft":false,"prerelease":false$extra,"assets":[{"name":"notes.txt","size":1,"browser_download_url":"https://github.com/n"},
        {"name":"ember-streak.apk","size":5200000,"browser_download_url":"$url","digest":"sha256:${"ab".repeat(32)}"}]}"""

    @Test
    fun aReleaseIsRead() {
        val r = AppFile.parse(release())!!
        assertEquals(31L, r.build)
        assertEquals(5200000L, r.size)
        assertEquals("ab".repeat(32), r.sha256)
        assertNull(AppFile.parse(release(tag = "v31")))
        assertNull(AppFile.parse(release(url = "https://example.com/ember-streak.apk")))
        assertNull(AppFile.parse(release(url = "http://github.com/ember-streak.apk")))
        assertNull(AppFile.parse("""{"tag_name":"android-v31","assets":[]}"""))
        assertTrue(AppFile.trusted("https://release-assets.githubusercontent.com/x"))
        assertFalse(AppFile.trusted("https://githubusercontent.com.example.com/x"))
    }

    @Test
    fun eachVersionIsAnnouncedOnce() {
        shadowOf(ctx).grantPermissions(Manifest.permission.POST_NOTIFICATIONS)
        assertFalse(UpdateNotice.screens(ctx, 20, 20, emptyList()))
        assertTrue(UpdateNotice.screens(ctx, 21, 20, listOf("A first thing")))
        assertFalse(UpdateNotice.screens(ctx, 21, 20, listOf("A first thing")))
        assertTrue(UpdateNotice.screens(ctx, 22, 20, emptyList()))
        assertEquals(1, notes.size)
        assertTrue(UpdateNotice.appFile(ctx, 31, 30))
        assertFalse(UpdateNotice.appFile(ctx, 31, 30))
    }

    @Test
    fun quietWhenOnScreenTurnedOffOrNotAllowed() {
        assertFalse(UpdateNotice.screens(ctx, 21, 20, emptyList())) // no permission yet
        shadowOf(ctx).grantPermissions(Manifest.permission.POST_NOTIFICATIONS)
        LiveUpdatePlugin.visible = true
        assertFalse(UpdateNotice.screens(ctx, 21, 20, emptyList()))
        LiveUpdatePlugin.visible = false
        UpdateNotice.setOn(ctx, false)
        assertFalse(UpdateNotice.screens(ctx, 21, 20, emptyList()))
        UpdateNotice.setOn(ctx, true)
        assertTrue(UpdateNotice.screens(ctx, 21, 20, emptyList())) // nothing was lost by staying quiet
    }

    @Test
    fun theJobIsPlannedOnce() {
        val js = ctx.getSystemService(JobScheduler::class.java)
        UpdateJob.schedule(ctx)
        UpdateJob.schedule(ctx)
        assertEquals(1, js.allPendingJobs.size)
        assertTrue(js.allPendingJobs[0].isPeriodic)
    }

    @Test
    fun theReceiverPassesOnWhatAndroidSays() {
        val heard = mutableListOf<String>()
        AppFile.listener = { s, m -> heard.add("$s ${m ?: ""}".trim()) }
        val r = UpdateReceiver()
        r.onReceive(ctx, Intent(UpdateReceiver.ACTION).putExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE_ABORTED))
        r.onReceive(ctx, Intent(UpdateReceiver.ACTION).putExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_PENDING_USER_ACTION).putExtra(Intent.EXTRA_INTENT, Intent("ask")))
        AppFile.listener = null
        assertEquals(listOf("failed it was cancelled", "confirm"), heard)
        assertEquals("ask", shadowOf(ctx).nextStartedActivity.action)
        shadowOf(ctx).grantPermissions(Manifest.permission.POST_NOTIFICATIONS)
        r.onReceive(ctx, Intent(Intent.ACTION_MY_PACKAGE_REPLACED))
        assertEquals(0, notes.size) // installed by hand: no message
        UpdateNotice.prefs(ctx).edit().putLong("installing", 31).commit()
        r.onReceive(ctx, Intent(Intent.ACTION_MY_PACKAGE_REPLACED))
        assertEquals(1, notes.size)
    }
}
