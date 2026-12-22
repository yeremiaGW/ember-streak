package app.emberstreak

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/** Lets the web page keep the home screen widget up to date, offer to add it, and hear what was tapped on it. */
@CapacitorPlugin(name = "Widget")
class WidgetPlugin : Plugin() {
    override fun load() = tapped(activity?.intent)

    override fun handleOnNewIntent(intent: Intent) = tapped(intent)

    /** A tap on the widget. The page may still be loading, so the event waits until it listens. */
    private fun tapped(intent: Intent?) {
        val to = intent?.getStringExtra(StreakWidget.GO) ?: return
        intent.removeExtra(StreakWidget.GO)
        // Coming back from the recent apps list repeats the old intent. That isn't a tap.
        if (intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY != 0) return
        notifyListeners("go", JSObject().put("to", to), true)
    }

    /**
     * Saves the page's snapshot as JSON text (see [WidgetState.from]) and redraws the widget. Answers with the
     * signature of the look it has, so the page knows whether to send a new one.
     */
    @PluginMethod
    fun set(call: PluginCall) {
        val data = call.getString("data")
        if (data == null || data.length > 2000) {
            call.reject("data must be a short JSON text")
            return
        }
        context.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY, data).apply()
        redraw()
        call.resolve(JSObject().put("look", WidgetLook.load(context)?.sig ?: ""))
    }

    /** Saves Ember's pictures, colours and lines (see [WidgetLook]) and redraws the widget. */
    @PluginMethod
    fun look(call: PluginCall) {
        val data = call.getString("data")
        if (data == null || data.length > WidgetLook.MAX) {
            call.reject("data must be a JSON text")
            return
        }
        try {
            WidgetLook.save(context, data)
        } catch (e: Exception) {
            call.reject("The look could not be saved")
            return
        }
        redraw()
        call.resolve()
    }

    private fun redraw() {
        try {
            StreakWidget.refresh(context)
        } catch (e: Exception) {
            // What was sent is saved; the next scheduled redraw shows it.
        }
    }

    /** Asks the launcher to add the widget. Not every launcher supports this. */
    @PluginMethod
    fun pin(call: PluginCall) {
        val r = JSObject()
        try {
            val manager = AppWidgetManager.getInstance(context)
            val ok = manager != null && manager.isRequestPinAppWidgetSupported
            if (ok) manager.requestPinAppWidget(ComponentName(context, StreakWidget::class.java), null, null)
            r.put("supported", ok)
        } catch (e: Exception) {
            r.put("supported", false)
        }
        call.resolve(r)
    }
}
