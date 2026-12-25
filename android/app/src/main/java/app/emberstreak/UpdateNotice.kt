package app.emberstreak

import android.Manifest
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat

/** The notifications about updates. Each version is announced once, and never while the app is on screen. */
object UpdateNotice {
    const val EXTRA = "app.emberstreak.UPDATE"
    private const val CHANNEL = "updates"
    private const val ID = 7001

    fun prefs(context: Context): SharedPreferences = context.getSharedPreferences("LiveUpdate", Context.MODE_PRIVATE)

    fun isOn(context: Context): Boolean = prefs(context).getBoolean("notify", true)

    fun setOn(context: Context, on: Boolean) = prefs(context).edit().putBoolean("notify", on).apply()

    /** New screens are downloaded and waiting: [next] is their version number (30 is shown as 0.30), [seen] the one the person knows. */
    fun screens(context: Context, next: Int, seen: Int, notes: List<String>): Boolean {
        if (!due(context, "toldWeb", next.toLong(), seen.toLong())) return false
        val text = if (notes.isEmpty()) "Tap to open the new version." else notes.joinToString("\n") { "• $it" }
        return post(context, "Version 0.$next is here", notes.firstOrNull() ?: "Tap to open the new version.", text)
            .also { if (it) told(context, "toldWeb", next.toLong()) }
    }

    fun appFile(context: Context, build: Long, installed: Long): Boolean {
        if (!due(context, "toldApp", build, installed)) return false
        val text = "Tap to open Ember Streak and install it. Your log, Ember and cinders stay."
        return post(context, "A new app file is ready", text, text).also { if (it) told(context, "toldApp", build) }
    }

    /** Android closed the app to replace it. This is the way back in. */
    fun installed(context: Context) {
        if (NotificationManagerCompat.from(context).areNotificationsEnabled()) {
            post(context, "Ember Streak is updated", "Tap to open it again.", "Tap to open it again.")
        }
    }

    fun clear(context: Context) = NotificationManagerCompat.from(context).cancel(ID)

    private fun due(context: Context, key: String, new: Long, have: Long) =
        new > have && isOn(context) && !LiveUpdatePlugin.visible && prefs(context).getLong(key, 0) < new

    private fun told(context: Context, key: String, value: Long) = prefs(context).edit().putLong(key, value).apply()

    @SuppressLint("MissingPermission")
    private fun post(context: Context, title: String, line: String, text: String): Boolean {
        val man = NotificationManagerCompat.from(context)
        if (!man.areNotificationsEnabled()) return false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return false
        context.getSystemService(NotificationManager::class.java)
            .createNotificationChannel(NotificationChannel(CHANNEL, "Updates", NotificationManager.IMPORTANCE_DEFAULT))
        val open = Intent(context, MainActivity::class.java).putExtra(EXTRA, true)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        val tap = PendingIntent.getActivity(context, ID, open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val n: Notification = NotificationCompat.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_ember)
            .setColor(0xFFEB5A1E.toInt())
            .setContentTitle(title)
            .setContentText(line)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setContentIntent(tap)
            .setAutoCancel(true)
            .build()
        man.notify(ID, n)
        return true
    }
}
