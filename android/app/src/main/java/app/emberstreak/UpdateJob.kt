package app.emberstreak

import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.ComponentName
import android.content.Context
import androidx.core.content.pm.PackageInfoCompat
import kotlin.concurrent.thread

/** Looks for updates about four times a day while the app is closed, gets new screens ready and tells the person once. */
class UpdateJob : JobService() {
    override fun onStartJob(params: JobParameters): Boolean {
        thread(name = "ember-update") {
            try {
                run(applicationContext)
            } finally {
                jobFinished(params, false)
            }
        }
        return true
    }

    override fun onStopJob(params: JobParameters): Boolean = true

    companion object {
        private const val ID = 7100
        private const val EVERY = 6 * 60 * 60 * 1000L

        fun schedule(context: Context) {
            try {
                val js = context.getSystemService(JobScheduler::class.java) ?: return
                if (js.getPendingJob(ID) != null) return
                js.schedule(
                    JobInfo.Builder(ID, ComponentName(context, UpdateJob::class.java))
                        .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                        .setPeriodic(EVERY)
                        .setPersisted(true)
                        .build()
                )
            } catch (e: Exception) {
                // Without the job the app still finds updates whenever it is open.
            }
        }

        /** The open app looks for itself, so this only runs while it is off screen. */
        fun run(context: Context) {
            if (LiveUpdatePlugin.visible) return
            val told = try {
                val web = WebFiles(context)
                web.sync()
                UpdateNotice.screens(context, WebFiles.number(web.nextVersion()), web.lastSeen(), web.nextNotes())
            } catch (e: Exception) {
                false
            }
            if (told) return // one notification at a time: the app file is mentioned at the next look, or in the app
            try {
                val rel = AppFile(context).latest() ?: return
                val have = PackageInfoCompat.getLongVersionCode(context.packageManager.getPackageInfo(context.packageName, 0))
                UpdateNotice.appFile(context, rel.build, have)
            } catch (e: Exception) {
                // No connection, or GitHub did not answer. The next look tries again.
            }
        }
    }
}
