package app.emberstreak

import android.content.Context
import androidx.core.content.FileProvider
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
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
    fun theCacheFolderHasAShareableAddress() {
        val file = File(File(ctx.cacheDir, "share").apply { mkdirs() }, "ember-week-2026-12-21.png")
        file.writeBytes(byteArrayOf(1))
        val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", file)
        assertEquals("content", uri.scheme)
        assertEquals(ctx.packageName + ".fileprovider", uri.authority)
    }
}
