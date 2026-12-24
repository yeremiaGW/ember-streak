package app.emberstreak

import android.content.ContentResolver
import android.content.ContentUris
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.provider.OpenableColumns
import androidx.annotation.RequiresApi
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException

/**
 * The copies Ember keeps by itself. The page hands over its backup text after a change, and the text goes to three places:
 *  - the app's own folder. Android's backup, when it is on for this phone, brings it along to a new phone.
 *  - Download/Ember Streak on the phone: one file for every day with a change. The newest [KEEP] stay, even when the app is deleted.
 *  - a file the person made once in a place of their choice, such as Google Drive. It outlives a lost phone.
 * One place failing never stops the others.
 */
class BackupStore(private val context: Context) {
    private val dir get() = File(context.filesDir, "backup")
    private val own get() = File(dir, "ember-streak-backup.json")
    private val prefs: SharedPreferences get() = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
    private val resolver: ContentResolver get() = context.contentResolver

    /** One place: when the last copy went there, and what was wrong if it didn't. */
    data class Place(val title: String, val file: String, val at: Long, val error: String?)

    data class Status(val own: Long, val phone: Place?, val files: Int, val chosen: Place?)

    /** A copy that can be brought back. [id] is "own" or the number Android gave the file in Downloads. */
    data class Copy(val id: String, val name: String, val at: Long, val size: Long)

    /** Saves [bytes] in all places. [name] is the file name in Downloads and carries the day. */
    fun save(bytes: ByteArray, name: String, now: Long = System.currentTimeMillis()): Status {
        val e = prefs.edit()
        writeOwn(bytes)
        if (phoneWorks()) {
            val error = attempt { toDownloads(bytes, name) }
            e.putString("phoneError", error)
            if (error == null) e.putLong("phoneAt", now).putString("phoneFile", name)
        }
        chosenUri()?.let { uri ->
            val error = attempt { write(uri, bytes) }
            e.putString("chosenError", error)
            if (error == null) e.putLong("chosenAt", now)
        }
        e.apply()
        return status()
    }

    fun status(): Status {
        val p = prefs
        val phone = if (phoneWorks()) Place("Downloads", p.getString("phoneFile", "") ?: "", p.getLong("phoneAt", 0), p.getString("phoneError", null)) else null
        val chosen = if (p.getString("uri", "").isNullOrEmpty()) null else {
            // Android takes the permission back when the file is deleted, moved away or the phone is a new one
            val lost = if (chosenUri() == null) "The file is gone or the permission ended. Choose the place again." else null
            Place(p.getString("place", "") ?: "", p.getString("file", "") ?: "", p.getLong("chosenAt", 0), lost ?: p.getString("chosenError", null))
        }
        return Status(if (own.isFile) own.lastModified() else 0, phone, if (phoneWorks()) (quiet { downloads().size } ?: 0) else 0, chosen)
    }

    /** The copies on this phone, newest first. The one in the app's own folder is only listed when Downloads doesn't have the same. */
    fun copies(): List<Copy> {
        val list = ArrayList<Copy>()
        if (phoneWorks()) quiet { downloads() }?.forEach { list.add(Copy(it.id.toString(), it.name, it.at, it.size)) }
        if (own.isFile) {
            val mine = own.readBytes()
            if (list.none { it.size == own.length() && quiet { read(it.id).contentEquals(mine) } == true }) {
                list.add(Copy("own", own.name, own.lastModified(), own.length()))
            }
        }
        return list.sortedByDescending { it.at }
    }

    fun read(id: String): ByteArray {
        if (id == "own") return own.readBytes()
        val row = id.toLongOrNull() ?: throw FileNotFoundException("No such copy")
        if (!phoneWorks()) throw FileNotFoundException("No such copy")
        return (resolver.openInputStream(ContentUris.withAppendedId(downloadsUri(), row)) ?: throw FileNotFoundException("No such copy")).use { it.readBytes() }
    }

    /** The person made a file somewhere: remember it, and put the newest copy there right away. */
    fun choose(uri: Uri, now: Long = System.currentTimeMillis()): Status {
        try {
            resolver.takePersistableUriPermission(uri, RW)
        } catch (e: SecurityException) {
            throw IOException("That place doesn’t let Ember update the file later. Choose another one.")
        }
        val before = prefs.getString("uri", "")
        if (!before.isNullOrEmpty() && before != uri.toString()) release(Uri.parse(before))
        val error = if (own.isFile) attempt { write(uri, own.readBytes()) } else null
        prefs.edit().putString("uri", uri.toString()).putString("place", placeOf(uri)).putString("file", nameOf(uri))
            .putString("chosenError", error).putLong("chosenAt", if (error == null && own.isFile) now else 0).apply()
        return status()
    }

    /** Stops updating the chosen file. The file itself stays where it is. */
    fun forget(): Status {
        prefs.getString("uri", "")?.takeIf { it.isNotEmpty() }?.let { release(Uri.parse(it)) }
        prefs.edit().remove("uri").remove("place").remove("file").remove("chosenAt").remove("chosenError").apply()
        return status()
    }

    /**
     * Someone starts from zero although an older copy is here. That copy moves out of the way of the new ones:
     * it stays in Downloads under a name that is never cleaned up, and a chosen file is not written to any more.
     */
    fun setAside(day: String): Status {
        val old = own.takeIf { it.isFile }
        if (old != null) {
            if (phoneWorks()) attempt { insert("ember-streak-before-$day.json", old.readBytes()) }
            old.renameTo(File(dir, "before-$day.json"))
        }
        return forget()
    }

    private fun writeOwn(bytes: ByteArray) {
        dir.mkdirs()
        val tmp = File(dir, "new.tmp")
        tmp.writeBytes(bytes)
        if (!tmp.renameTo(own)) {
            own.delete()
            if (!tmp.renameTo(own)) throw IOException("Could not save the copy on this phone")
        }
    }

    // ---- Downloads (Android 10 and later; earlier versions would need a permission for all files)

    private fun phoneWorks() = Build.VERSION.SDK_INT >= 29

    private data class Row(val id: Long, val name: String, val at: Long, val size: Long)

    @RequiresApi(29)
    private fun downloadsUri(): Uri = MediaStore.Downloads.EXTERNAL_CONTENT_URI

    /** Our own files there, the newest day first. Android only shows an app what it saved itself. */
    @RequiresApi(29)
    private fun downloads(): List<Row> {
        val rows = ArrayList<Row>()
        val c = MediaStore.Downloads.DISPLAY_NAME
        resolver.query(
            downloadsUri(), arrayOf(MediaStore.Downloads._ID, c, MediaStore.Downloads.DATE_MODIFIED, MediaStore.Downloads.SIZE),
            "${MediaStore.Downloads.RELATIVE_PATH}=? AND $c LIKE ?", arrayOf(FOLDER, "$NAME%"), null
        )?.use { q ->
            while (q.moveToNext()) rows.add(Row(q.getLong(0), q.getString(1) ?: "", q.getLong(2) * 1000, q.getLong(3)))
        }
        return rows.sortedByDescending { it.name }
    }

    @RequiresApi(29)
    private fun toDownloads(bytes: ByteArray, name: String) {
        val today = downloads().firstOrNull { it.name == name }
        val done = today != null && attempt { write(ContentUris.withAppendedId(downloadsUri(), today.id), bytes) } == null
        if (!done) {
            // someone deleted today's file by hand: take the empty entry away and make a new one
            if (today != null) resolver.delete(ContentUris.withAppendedId(downloadsUri(), today.id), null, null)
            insert(name, bytes)
        }
        // the names carry the day, so the oldest ones are at the end
        downloads().drop(KEEP).forEach { resolver.delete(ContentUris.withAppendedId(downloadsUri(), it.id), null, null) }
    }

    @RequiresApi(29)
    private fun insert(name: String, bytes: ByteArray) {
        val uri = resolver.insert(downloadsUri(), ContentValues().apply {
            put(MediaStore.Downloads.DISPLAY_NAME, name)
            put(MediaStore.Downloads.MIME_TYPE, "application/json")
            put(MediaStore.Downloads.RELATIVE_PATH, FOLDER)
            put(MediaStore.Downloads.IS_PENDING, 1)
        }) ?: throw IOException("Downloads didn’t take the file")
        try {
            write(uri, bytes)
            resolver.update(uri, ContentValues().apply { put(MediaStore.Downloads.IS_PENDING, 0) }, null, null)
        } catch (e: Exception) {
            quiet { resolver.delete(uri, null, null) }
            throw e
        }
    }

    // ---- the chosen place

    /** The chosen file, as long as Android still lets the app write to it. */
    private fun chosenUri(): Uri? {
        val s = prefs.getString("uri", "")
        if (s.isNullOrEmpty()) return null
        return resolver.persistedUriPermissions.firstOrNull { it.uri.toString() == s && it.isWritePermission }?.uri
    }

    private fun release(uri: Uri) {
        quiet { resolver.releasePersistableUriPermission(uri, RW) }
    }

    private fun nameOf(uri: Uri): String = quiet {
        resolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { if (it.moveToFirst()) it.getString(0) else null }
    } ?: "ember-streak-backup.json"

    private fun placeOf(uri: Uri): String = PLACES[uri.authority] ?: quiet {
        uri.authority?.let { context.packageManager.resolveContentProvider(it, 0)?.loadLabel(context.packageManager)?.toString() }
    } ?: "The place you chose"

    private fun write(uri: Uri, bytes: ByteArray) {
        // "wt" empties the file first, or the end of a longer old copy would stay behind the new one
        (resolver.openOutputStream(uri, "wt") ?: throw IOException("The file can’t be opened")).use { it.write(bytes) }
    }

    /** Runs [work] and returns what went wrong in a few words, or null. */
    private fun attempt(work: () -> Unit): String? = try {
        work()
        null
    } catch (e: FileNotFoundException) {
        "The file is gone"
    } catch (e: SecurityException) {
        "Android didn’t allow it"
    } catch (e: Exception) {
        e.message ?: "It didn’t work"
    }

    private fun <T> quiet(work: () -> T): T? = try {
        work()
    } catch (e: Exception) {
        null
    }

    companion object {
        const val PREFS = "AutoBackup"
        const val KEEP = 4
        const val NAME = "ember-streak-backup-"
        val FOLDER = Environment.DIRECTORY_DOWNLOADS + "/Ember Streak/"
        private const val RW = Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION
        private val PLACES = mapOf(
            "com.google.android.apps.docs.storage" to "Google Drive",
            "com.google.android.apps.docs.storage.legacy" to "Google Drive",
            "com.microsoft.skydrive.content.StorageAccessProvider" to "OneDrive",
            "com.dropbox.product.android.dbapp.document_provider.documents" to "Dropbox",
            "com.android.providers.downloads.documents" to "Downloads",
            "com.android.externalstorage.documents" to "A folder on this phone"
        )
    }
}
