package app.emberstreak

import android.app.Application
import android.content.ContentProvider
import android.content.ContentUris
import android.content.ContentValues
import android.content.Intent
import android.database.Cursor
import android.database.MatrixCursor
import android.net.Uri
import android.os.Build
import android.os.ParcelFileDescriptor
import android.provider.MediaStore
import android.provider.OpenableColumns
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import org.robolectric.util.ReflectionHelpers
import java.io.File
import java.io.FileNotFoundException

/** The copies Ember keeps by itself: where they go, how many stay, and that one place failing never stops the others. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class AutoBackupTest {
    private val ctx: Application get() = RuntimeEnvironment.getApplication()
    private lateinit var media: FakeDownloads
    private lateinit var drive: FakeDrive
    private lateinit var store: BackupStore
    private val doc = Uri.parse("content://$DRIVE/document/7")

    @Before
    fun setUp() {
        media = Robolectric.buildContentProvider(FakeDownloads::class.java).create("media").get()
        drive = Robolectric.buildContentProvider(FakeDrive::class.java).create(DRIVE).get()
        store = BackupStore(ctx)
    }

    private fun text(n: Int, pad: Int = 0) = "{\"app\":\"ember-streak\",\"n\":$n,\"x\":\"${"y".repeat(pad)}\"}".toByteArray()
    private fun day(n: Int) = "ember-streak-backup-2026-12-%02d.json".format(n)
    private val own get() = File(ctx.filesDir, "backup/ember-streak-backup.json")

    @Test
    fun aCopyLandsInTheAppAndInDownloads() {
        val s = store.save(text(1), day(20), 1000)
        assertArrayEquals(text(1), own.readBytes())
        assertEquals(listOf(day(20)), media.names())
        assertEquals(BackupStore.FOLDER, media.rows.values.single().folder)
        assertArrayEquals(text(1), media.rows.values.single().file.readBytes())
        assertTrue("other apps may see the file now", !media.rows.values.single().pending)
        assertEquals(1000, s.phone!!.at)
        assertEquals(day(20), s.phone!!.file)
        assertNull(s.phone!!.error)
        assertEquals(1, s.files)
        assertNull(s.chosen)
    }

    @Test
    fun theSameDayIsReplacedCompletely() {
        store.save(text(1, 500), day(20))
        store.save(text(2), day(20))
        assertEquals(listOf(day(20)), media.names())
        assertArrayEquals("nothing of the longer copy is left", text(2), media.rows.values.single().file.readBytes())
    }

    @Test
    fun fourDaysStay() {
        for (d in listOf(3, 9, 10, 14, 21, 22)) store.save(text(d), day(d))
        assertEquals(listOf(10, 14, 21, 22).map { day(it) }, media.names().sorted())
        assertEquals(4, store.status().files)
    }

    @Test
    fun aFileDeletedByHandComesBack() {
        store.save(text(1), day(20))
        media.rows.values.single().file.delete()
        media.broken = true
        val s = store.save(text(2), day(20))
        assertNull(s.phone!!.error)
        assertArrayEquals(text(2), media.rows.values.single().file.readBytes())
    }

    @Test
    fun aChosenPlaceIsKeptUpToDate() {
        store.save(text(1), day(20))
        val s = store.choose(doc, 5000)
        assertEquals("Google Drive", s.chosen!!.title)
        assertEquals("ember-streak-backup.json", s.chosen!!.file)
        assertEquals(5000, s.chosen!!.at)
        assertArrayEquals("the newest copy is there right away", text(1), drive.file.readBytes())
        val t = store.save(text(2), day(21), 9000)
        assertArrayEquals(text(2), drive.file.readBytes())
        assertEquals(9000, t.chosen!!.at)
        assertNull(t.chosen!!.error)
    }

    @Test
    fun oneFailingPlaceDoesNotStopTheOthers() {
        store.save(text(1), day(20))
        store.choose(doc, 5000)
        drive.gone = true
        val s = store.save(text(2), day(21), 9000)
        assertEquals("The file is gone", s.chosen!!.error)
        assertEquals("the time of the last good copy stays", 5000, s.chosen!!.at)
        assertNull(s.phone!!.error)
        assertArrayEquals(text(2), own.readBytes())
        media.full = true
        val t = store.save(text(3), day(22), 9500)
        assertEquals("Downloads didn’t take the file", t.phone!!.error)
        assertEquals(9000, t.phone!!.at)
        assertArrayEquals(text(3), own.readBytes())
        drive.gone = false
        media.full = false
        val u = store.save(text(4), day(23), 9900)
        assertNull(u.phone!!.error)
        assertNull(u.chosen!!.error)
        assertArrayEquals(text(4), drive.file.readBytes())
    }

    @Test
    fun aPlaceWithoutPermissionSaysSo() {
        store.save(text(1), day(20))
        store.choose(doc)
        ctx.contentResolver.releasePersistableUriPermission(doc, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
        val s = store.save(text(2), day(21))
        assertNotNull(s.chosen!!.error)
        assertArrayEquals("nothing is written there any more", text(1), drive.file.readBytes())
    }

    @Test
    fun forgettingLeavesTheFile() {
        store.save(text(1), day(20))
        store.choose(doc)
        assertNull(store.forget().chosen)
        assertTrue(ctx.contentResolver.persistedUriPermissions.isEmpty())
        store.save(text(2), day(21))
        assertArrayEquals(text(1), drive.file.readBytes())
    }

    @Test
    fun startingFromZeroKeepsTheOldCopy() {
        store.save(text(99), day(1))
        store.choose(doc)
        store.setAside("2026-12-10")
        assertNull("the chosen file is not written to any more", store.status().chosen)
        for (d in 11..16) store.save(text(d), day(d))
        assertTrue(media.names().contains("ember-streak-before-2026-12-10.json"))
        assertArrayEquals(text(99), media.rows.values.first { it.name.startsWith("ember-streak-before") }.file.readBytes())
        assertArrayEquals(text(99), File(ctx.filesDir, "backup/before-2026-12-10.json").readBytes())
        assertArrayEquals(text(99), drive.file.readBytes())
        assertEquals(listOf(13, 14, 15, 16).map { day(it) }, media.names().filter { it.startsWith("ember-streak-backup-") }.sorted())
    }

    @Test
    fun copiesCanBeReadAgain() {
        for (d in listOf(20, 21, 22)) store.save(text(d), day(d))
        val list = store.copies()
        assertEquals("the app's own copy is the same as today's file, so it is listed once", 3, list.size)
        assertArrayEquals(text(21), store.read(list.first { it.name == day(21) }.id))
        assertArrayEquals(text(22), store.read("own"))
        media.rows.clear()
        assertEquals(listOf("own"), store.copies().map { it.id })
        assertTrue(runCatching { store.read("12345") }.isFailure)
        assertTrue(runCatching { store.read("../../secret") }.isFailure)
    }

    @Test
    fun olderAndroidKeepsItsOwnCopyOnly() {
        val now = Build.VERSION.SDK_INT
        ReflectionHelpers.setStaticField(Build.VERSION::class.java, "SDK_INT", 28)
        try {
            val s = store.save(text(1), day(20))
            assertNull(s.phone)
            assertTrue(s.own > 0)
            assertTrue(media.rows.isEmpty())
            assertEquals(listOf("own"), store.copies().map { it.id })
        } finally {
            ReflectionHelpers.setStaticField(Build.VERSION::class.java, "SDK_INT", now)
        }
    }

    /** Android's Downloads list: names, folders and files, as far as the app uses them. */
    class FakeDownloads : ContentProvider() {
        class Row(val name: String, val folder: String, var pending: Boolean, val file: File, val at: Long)

        val rows = sortedMapOf<Long, Row>()
        var full = false
        var broken = false // the entry is still there, but its file can't be opened
        private var next = 100L

        fun names() = rows.values.map { it.name }

        override fun onCreate() = true
        override fun getType(uri: Uri) = "application/json"

        override fun insert(uri: Uri, v: ContentValues?): Uri? {
            if (full) return null
            val id = next++
            rows[id] = Row(v!!.getAsString(MediaStore.Downloads.DISPLAY_NAME), v.getAsString(MediaStore.Downloads.RELATIVE_PATH), v.getAsInteger(MediaStore.Downloads.IS_PENDING) == 1, File.createTempFile("download", null), id)
            return ContentUris.withAppendedId(uri, id)
        }

        override fun query(uri: Uri, projection: Array<out String>?, selection: String?, args: Array<out String>?, order: String?): Cursor {
            assertEquals("relative_path=? AND _display_name LIKE ?", selection)
            val c = MatrixCursor(projection)
            rows.filter { it.value.folder == args!![0] && it.value.name.startsWith(args[1].removeSuffix("%")) }
                .forEach { (id, r) -> c.addRow(arrayOf<Any>(id, r.name, System.currentTimeMillis() / 1000 + r.at, r.file.length())) }
            return c
        }

        override fun update(uri: Uri, v: ContentValues?, s: String?, a: Array<out String>?): Int {
            rows[ContentUris.parseId(uri)]!!.pending = v!!.getAsInteger(MediaStore.Downloads.IS_PENDING) == 1
            return 1
        }

        override fun delete(uri: Uri, s: String?, a: Array<out String>?): Int {
            broken = false
            return if (rows.remove(ContentUris.parseId(uri)) != null) 1 else 0
        }

        override fun openFile(uri: Uri, mode: String): ParcelFileDescriptor {
            val r = rows[ContentUris.parseId(uri)]
            if (r == null || broken) throw FileNotFoundException("no such file")
            return ParcelFileDescriptor.open(r.file, ParcelFileDescriptor.parseMode(mode))
        }
    }

    /** One document in Google Drive. */
    class FakeDrive : ContentProvider() {
        val file: File = File.createTempFile("drive", null)
        var gone = false

        override fun onCreate() = true
        override fun getType(uri: Uri) = "application/json"
        override fun insert(uri: Uri, v: ContentValues?): Uri? = null
        override fun update(uri: Uri, v: ContentValues?, s: String?, a: Array<out String>?) = 0
        override fun delete(uri: Uri, s: String?, a: Array<out String>?) = 0
        override fun query(uri: Uri, p: Array<out String>?, s: String?, a: Array<out String>?, o: String?): Cursor =
            MatrixCursor(arrayOf(OpenableColumns.DISPLAY_NAME)).apply { addRow(arrayOf("ember-streak-backup.json")) }

        override fun openFile(uri: Uri, mode: String): ParcelFileDescriptor {
            if (gone) throw FileNotFoundException("deleted")
            return ParcelFileDescriptor.open(file, ParcelFileDescriptor.parseMode(mode))
        }
    }

    companion object {
        const val DRIVE = "com.google.android.apps.docs.storage"
    }
}
