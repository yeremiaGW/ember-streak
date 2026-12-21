package app.emberstreak

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/** Lets the web page keep the home screen widget up to date, and offer to add it. */
@CapacitorPlugin(name = "Widget")
class WidgetPlugin : Plugin() {
    /** Saves the page's snapshot ({wk, week, goal, streak, next} as JSON text) and redraws the widget. */
    @PluginMethod
    fun set(call: PluginCall) {
        val data = call.getString("data")
        if (data == null || data.length > 2000) {
            call.reject("data must be a short JSON text")
            return
        }
        context.getSharedPreferences(StreakWidget.PREFS, Context.MODE_PRIVATE).edit().putString(StreakWidget.KEY, data).apply()
        try {
            StreakWidget.refresh(context)
        } catch (e: Exception) {
            // The snapshot is saved; the next scheduled redraw shows it.
        }
        call.resolve()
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
