package app.emberstreak;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import kotlin.Unit;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(AutoBackupPlugin.class);
        registerPlugin(HealthConnectPlugin.class);
        registerPlugin(HeartRatePlugin.class);
        registerPlugin(LiveUpdatePlugin.class);
        registerPlugin(ShareCardPlugin.class);
        registerPlugin(WidgetPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // The app is dark in both themes, so keep the status and navigation bar icons light.
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setAppearanceLightStatusBars(false);
        bars.setAppearanceLightNavigationBars(false);
        BackKey back = new BackKey((js, answer) -> {
            WebView web = getBridge() == null ? null : getBridge().getWebView();
            if (web == null) answer.invoke(null);
            else web.evaluateJavascript(js, answer::invoke);
            return Unit.INSTANCE;
        }, () -> {
            moveTaskToBack(true);
            return Unit.INSTANCE;
        });
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                back.press();
            }
        });
    }
}
