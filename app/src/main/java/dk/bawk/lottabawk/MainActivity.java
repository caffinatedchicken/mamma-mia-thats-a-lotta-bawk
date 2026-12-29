package dk.bawk.lottabawk;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** A thin shell: the screens live in assets/, and everything is stored on the phone. */
public class MainActivity extends Activity {
    static final String SHOP = "dk.bawk.lottabawk.SHOP";
    WebView web;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; } // never leave the app
        });
        web.addJavascriptInterface(new Bridge(), "Bawk");
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF22552E);
        root.addView(web);
        // Android 15 draws behind the system bars, so keep clear of them and of the keyboard.
        root.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
            return in.consumeSystemWindowInsets();
        });
        setContentView(root);
        web.loadUrl("file:///android_asset/index.html" + (SHOP.equals(getIntent().getAction()) ? "#shop" : ""));
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (SHOP.equals(i.getAction())) web.evaluateJavascript("setTab('shop')", null);
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("goBack()", r -> { if (!"true".equals(r)) finish(); });
    }

    class Bridge {
        private SharedPreferences prefs() { return getSharedPreferences("lottabawk", MODE_PRIVATE); }
        @JavascriptInterface public String load() { return prefs().getString("state", "{}"); }
        @JavascriptInterface public void save(String s) { prefs().edit().putString("state", s).apply(); }
        @JavascriptInterface public void keepOn(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
        @JavascriptInterface public void share(String text) {
            Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
            runOnUiThread(() -> startActivity(Intent.createChooser(i, null)));
        }
    }
}
