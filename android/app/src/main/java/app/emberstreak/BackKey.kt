package app.emberstreak

import android.os.Handler
import android.os.Looper

/**
 * What the phone's Back button does. It belongs to the page first: emberBack() closes a window, goes to Today
 * or asks before leaving, and says true. A page that has no emberBack (older web files), says false or doesn't
 * answer can't keep anyone in: then the app leaves, as Back does on its own.
 */
class BackKey(private val ask: (String, (String?) -> Unit) -> Unit, private val leave: () -> Unit) {
    private val main = Handler(Looper.getMainLooper())

    fun press() {
        var done = false
        fun go() {
            if (done) return
            done = true
            leave()
        }
        val late = Runnable { go() }
        main.postDelayed(late, WAIT_MS)
        ask(JS) { answer ->
            main.removeCallbacks(late)
            if (answer == "true") done = true else go()
        }
    }

    companion object {
        /** How long the page may take to answer. */
        const val WAIT_MS = 700L
        const val JS = "typeof emberBack === 'function' && emberBack()"
    }
}
