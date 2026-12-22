package app.emberstreak

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import androidx.core.content.IntentCompat

/** Hears from Android how an app file install is going, and when the app has been replaced. */
class UpdateReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        when (intent.action) {
            Intent.ACTION_MY_PACKAGE_REPLACED -> {
                UpdateJob.schedule(context)
                val p = UpdateNotice.prefs(context)
                if (p.getLong("installing", 0) > 0) {
                    p.edit().remove("installing").apply()
                    UpdateNotice.installed(context)
                }
            }
            ACTION -> when (intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE)) {
                PackageInstaller.STATUS_PENDING_USER_ACTION -> {
                    val ask = IntentCompat.getParcelableExtra(intent, Intent.EXTRA_INTENT, Intent::class.java) ?: return
                    AppFile.listener?.invoke("confirm", null)
                    try {
                        context.startActivity(ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                    } catch (e: Exception) {
                        AppFile.listener?.invoke("failed", "Android could not open its install window")
                    }
                }
                PackageInstaller.STATUS_SUCCESS -> {}
                else -> {
                    UpdateNotice.prefs(context).edit().remove("installing").apply()
                    AppFile.listener?.invoke("failed", reason(intent.getIntExtra(PackageInstaller.EXTRA_STATUS, 0)))
                }
            }
        }
    }

    companion object {
        const val ACTION = "app.emberstreak.INSTALL_STATUS"

        fun reason(status: Int): String = when (status) {
            PackageInstaller.STATUS_FAILURE_ABORTED -> "it was cancelled"
            PackageInstaller.STATUS_FAILURE_STORAGE -> "there is not enough space"
            PackageInstaller.STATUS_FAILURE_CONFLICT -> "it is signed with another key"
            PackageInstaller.STATUS_FAILURE_BLOCKED -> "Android blocked it"
            PackageInstaller.STATUS_FAILURE_INCOMPATIBLE -> "it does not fit this phone"
            else -> "Android refused the file"
        }
    }
}
