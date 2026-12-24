package app.emberstreak

import android.content.ContentValues
import android.content.Context
import android.os.Environment
import android.provider.MediaStore
import androidx.annotation.RequiresApi
import java.io.IOException

/** The phone's gallery, where Mi Fitness looks for the picture of a watch face. Android 10 and newer need no permission for it. */
object Gallery {
    /** Where the pictures go, in the way Android writes it. */
    val FOLDER = Environment.DIRECTORY_PICTURES + "/Ember Streak/"

    /** Saves a PNG as a new picture. Whoever looks at the gallery sees it once it is complete. */
    @RequiresApi(29)
    fun save(context: Context, name: String, png: ByteArray) {
        val resolver = context.contentResolver
        val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, name)
            put(MediaStore.Images.Media.MIME_TYPE, "image/png")
            put(MediaStore.Images.Media.RELATIVE_PATH, FOLDER)
            put(MediaStore.Images.Media.IS_PENDING, 1)
        }) ?: throw IOException("The gallery didn’t take the picture")
        try {
            (resolver.openOutputStream(uri, "wt") ?: throw IOException("The gallery didn’t take the picture")).use { it.write(png) }
            resolver.update(uri, ContentValues().apply { put(MediaStore.Images.Media.IS_PENDING, 0) }, null, null)
        } catch (e: Exception) {
            try {
                resolver.delete(uri, null, null)
            } catch (ignored: Exception) {
                // The empty entry disappears by itself after a week.
            }
            throw e
        }
    }
}
