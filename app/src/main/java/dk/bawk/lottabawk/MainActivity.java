package dk.bawk.lottabawk;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.util.Set;

/** A thin shell: the screens live in assets/, and everything is stored on the phone. */
public class MainActivity extends Activity {
    static final String SHOP = "dk.bawk.lottabawk.SHOP", ADD = "dk.bawk.lottabawk.ADD";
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
        web.loadUrl("file:///android_asset/index.html" + (SHOP.equals(getIntent().getAction()) ? "#shop" : ADD.equals(getIntent().getAction()) ? "#add" : ""));
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (SHOP.equals(i.getAction())) web.evaluateJavascript("setTab('shop')", null);
        if (ADD.equals(i.getAction())) web.evaluateJavascript("setTab('plan');document.getElementById('newitem').focus()", null);
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("goBack()", r -> { if (!"true".equals(r)) finish(); });
    }

    // Everything about the voice runs on the main thread.
    private TextToSpeech tts;
    private boolean ready;
    private String wanted, wantedLang;

    void say(String text, String lang) {
        wanted = text;
        wantedLang = lang;
        if (tts == null) tts = new TextToSpeech(getApplicationContext(), ok -> runOnUiThread(() -> {
            ready = ok == TextToSpeech.SUCCESS;
            if (ready) speakWanted(); else noVoice();
        }));
        else if (ready) speakWanted();
    }

    void hush() {
        wanted = null;
        if (tts != null && ready) tts.stop();
    }

    private void speakWanted() {
        if (wanted == null || tts == null) return;
        try {
            Voice v = pick(tts.getVoices(), wantedLang);
            if (v == null || tts.setVoice(v) != TextToSpeech.SUCCESS) { tts.stop(); noVoice(); return; }
            tts.setSpeechRate(0.95f);
            tts.speak(wanted, TextToSpeech.QUEUE_FLUSH, null, "grog");
        } catch (RuntimeException e) {
            noVoice();
        }
    }

    private void noVoice() {
        if (wanted != null) Toast.makeText(this, "da".equals(wantedLang) ? R.string.no_voice_da : R.string.no_voice_en, Toast.LENGTH_LONG).show();
    }

    /** Best installed voice that works without a network, so nothing leaves the phone. */
    static Voice pick(Set<Voice> all, String lang) {
        Voice best = null;
        if (all != null) for (Voice v : all) {
            if (!lang.equals(v.getLocale().getLanguage()) || v.isNetworkConnectionRequired()
                    || v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
            if (best == null || v.getQuality() > best.getQuality()) best = v;
        }
        return best;
    }

    @Override protected void onStop() {
        hush();
        super.onStop();
    }

    @Override protected void onDestroy() {
        if (tts != null) tts.shutdown();
        tts = null;
        super.onDestroy();
    }

    @Override public void onRequestPermissionsResult(int code, String[] what, int[] result) {
        web.evaluateJavascript("render()", null);
    }

    class Bridge {
        @JavascriptInterface public void remind(int minutes, String title, String text) { Reminder.set(MainActivity.this, minutes, title, text); }
        @JavascriptInterface public boolean canNotify() { return getSystemService(android.app.NotificationManager.class).areNotificationsEnabled(); }
        @JavascriptInterface public void askNotify() {
            if (Build.VERSION.SDK_INT >= 33) runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1));
        }
        @JavascriptInterface public void say(String text, String lang) { runOnUiThread(() -> MainActivity.this.say(text, lang)); }
        @JavascriptInterface public void hush() { runOnUiThread(MainActivity.this::hush); }
        private SharedPreferences prefs() { return getSharedPreferences("lottabawk", MODE_PRIVATE); }
        @JavascriptInterface public String load() { return prefs().getString("state", "{}"); }
        @JavascriptInterface public void save(String s) { prefs().edit().putString("state", s).apply(); }
        @JavascriptInterface public void keepOn(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
        /** The app stays offline: the phone's own browser looks up this one word. */
        @JavascriptInterface public void offers(String word, String stores) {
            String filter = stores.isEmpty() ? "" : "?businessIds=" + Uri.encode("[\"" + stores.replace(",", "\",\"") + "\"]");
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("https://etilbudsavis.dk/soeg/" + Uri.encode(word) + filter));
            runOnUiThread(() -> {
                try { startActivity(i); } catch (ActivityNotFoundException e) { Toast.makeText(MainActivity.this, R.string.no_browser, Toast.LENGTH_LONG).show(); }
            });
        }
        @JavascriptInterface public void share(String text) {
            Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
            runOnUiThread(() -> startActivity(Intent.createChooser(i, null)));
        }
    }
}
