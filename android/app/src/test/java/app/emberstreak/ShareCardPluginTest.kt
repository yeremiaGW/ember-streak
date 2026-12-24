package app.emberstreak

import android.content.Context
import androidx.core.content.FileProvider
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import java.io.File

/** The share card: file names from the page are made safe, only PNGs pass, and the cache folder can be shared. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class ShareCardPluginTest {
    private val ctx: Context get() = RuntimeEnvironment.getApplication()

    @Test
    fun namesFromThePageAreMadeSafe() {
        assertEquals("ember-week-2026-12-21.png", ShareCardPlugin.safeName("ember-week-2026-12-21.png"))
        assertEquals("etcpasswd.png", ShareCardPlugin.safeName("../../etc/passwd.png"))
        assertEquals("ember-streak.png", ShareCardPlugin.safeName("card.jpg"))
        assertEquals("ember-streak.png", ShareCardPlugin.safeName(null))
        assertEquals("ember-streak.png", ShareCardPlugin.safeName(".png"))
    }

    @Test
    fun onlyPngBytesPass() {
        val png = byteArrayOf(0x89.toByte(), 'P'.code.toByte(), 'N'.code.toByte(), 'G'.code.toByte(), 13, 10, 26, 10, 0)
        assertTrue(ShareCardPlugin.isPng(png))
        assertFalse(ShareCardPlugin.isPng("<html>".toByteArray()))
        assertFalse(ShareCardPlugin.isPng(ByteArray(0)))
    }

    @Test
    fun videosAreCheckedToo() {
        val mp4 = byteArrayOf(0, 0, 0, 28, 'f'.code.toByte(), 't'.code.toByte(), 'y'.code.toByte(), 'p'.code.toByte(), 'i'.code.toByte(), 's'.code.toByte(), 'o'.code.toByte(), '5'.code.toByte(), 0)
        val webm = byteArrayOf(0x1A, 0x45, 0xDF.toByte(), 0xA3.toByte(), 1)
        assertTrue(ShareCardPlugin.isMp4(mp4))
        assertFalse(ShareCardPlugin.isMp4(webm))
        assertTrue(ShareCardPlugin.isWebm(webm))
        assertFalse(ShareCardPlugin.isWebm(mp4))
        assertEquals("ember-2026-11.mp4", ShareCardPlugin.safeName("ember-2026-11.mp4", "mp4", "ember-streak.mp4"))
        assertEquals("ember-streak.mp4", ShareCardPlugin.safeName("ember-2026-11.png", "mp4", "ember-streak.mp4"))
    }

    @Test
    fun backupsAreCheckedToo() {
        assertTrue(ShareCardPlugin.isJson("{\"app\":\"ember-streak\"}".toByteArray()))
        assertFalse(ShareCardPlugin.isJson("<html>".toByteArray()))
        assertFalse(ShareCardPlugin.isJson(ByteArray(0)))
        assertEquals("ember-streak-backup-2026-12-22.json", ShareCardPlugin.safeName("ember-streak-backup-2026-12-22.json", "json", "ember-streak-backup.json"))
    }

    @Test
    fun theCacheFolderHasAShareableAddress() {
        val file = File(File(ctx.cacheDir, "share").apply { mkdirs() }, "ember-week-2026-12-21.png")
        file.writeBytes(byteArrayOf(1))
        val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", file)
        assertEquals("content", uri.scheme)
        assertEquals(ctx.packageName + ".fileprovider", uri.authority)
    }

    @Test
    fun aWatchFaceLandsInTheGallery() {
        val media = Robolectric.buildContentProvider(AutoBackupTest.FakeDownloads::class.java).create("media").get()
        val png = byteArrayOf(0x89.toByte(), 'P'.code.toByte(), 'N'.code.toByte(), 'G'.code.toByte(), 13, 10, 26, 10, 0)
        Gallery.save(ctx, "ember-watch-face.png", png)
        val row = media.rows.values.single()
        assertEquals("ember-watch-face.png", row.name)
        assertEquals("Pictures/Ember Streak/", row.folder)
        assertTrue("the picture is whole", row.file.readBytes().contentEquals(png))
        assertFalse("and everyone may see it", row.pending)
    }
}
