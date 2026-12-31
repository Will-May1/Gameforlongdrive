package com.lastcoach.game;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** Shows the game, which is all inside the app, and does the few things a web page can't do for itself. */
public class MainActivity extends Activity {
    // An address Google keeps for pages that are inside an app. Nothing is ever fetched from it.
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/index.html";
    static final int SAVE_FILE = 1;
    static final int OPEN_FILE = 2;

    private static long lastGone;

    WebView web;
    private SharedPreferences saves;
    private TextToSpeech speech;
    private volatile boolean canSpeak;
    private String toSave;
    private ValueCallback<Uri[]> opening;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        saves = getSharedPreferences("saves", Context.MODE_PRIVATE);
        if (state != null) toSave = state.getString("toSave");
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        // The game has text sizes of its own.
        s.setTextZoom(100);
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(new Files());
        web.addJavascriptInterface(new Bridge(), "LastCoachApp");
        setContentView(web);
        startVoice();
        web.loadUrl(HOME);
    }

    /** Hands the page its files from inside the app, and refuses anything else. */
    class Pages extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return answer(request.getUrl());
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, String url) {
            return !HOST.equals(Uri.parse(url).getHost());
        }

        // From Android 8. Without this, the whole app would close.
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            startOver();
            return true;
        }
    }

    /** Android can take the web view's memory back while the game is behind something else. Opens it again where it was. */
    void startOver() {
        if (isFinishing()) return;
        // Twice in a row means it can't be opened at all, so stop instead of trying for ever.
        long now = SystemClock.elapsedRealtime();
        if (lastGone != 0 && now - lastGone < 15000) {
            say("This phone's Android System WebView stopped working. Updating it in the Play Store may help.");
            finish();
            return;
        }
        lastGone = now;
        recreate();
    }

    WebResourceResponse answer(Uri url) {
        String path = url.getPath();
        if (HOST.equals(url.getHost()) && path != null && !path.contains("..")) {
            if (path.equals("/")) path = "/index.html";
            try {
                InputStream in = getAssets().open("www" + path);
                Map<String, String> headers = new HashMap<String, String>();
                headers.put("Cache-Control", "no-store");
                String type = type(path);
                return new WebResourceResponse(type, type.startsWith("text/") ? "utf-8" : null, 200, "OK", headers, in);
            } catch (IOException e) {
                // Not one of ours.
            }
        }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
    }

    static String type(String path) {
        if (path.endsWith(".html")) return "text/html";
        if (path.endsWith(".js")) return "text/javascript";
        if (path.endsWith(".css")) return "text/css";
        if (path.endsWith(".png")) return "image/png";
        if (path.endsWith(".mp3")) return "audio/mpeg";
        if (path.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    /** What the page can ask for, as LastCoachApp. These run off the main thread. */
    class Bridge {
        @JavascriptInterface
        public String read(String key) {
            return saves.getString(key, null);
        }

        /** On disk before it returns, so nothing is lost however the app is closed. */
        @JavascriptInterface
        public boolean write(String key, String value) {
            return saves.edit().putString(key, value).commit();
        }

        @JavascriptInterface
        public void saveFile(final String name, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    toSave = text;
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
                    try {
                        startActivityForResult(i, SAVE_FILE);
                    } catch (ActivityNotFoundException e) {
                        say("This phone has no app for saving files.");
                    }
                }
            });
        }

        @JavascriptInterface
        public boolean canSpeak() {
            return canSpeak;
        }

        @JavascriptInterface
        public void speak(String text) {
            if (canSpeak) speech.speak(text, TextToSpeech.QUEUE_ADD, null, "coach");
        }

        @JavascriptInterface
        public void hush() {
            if (canSpeak) speech.stop();
        }
    }

    /** Restoring a save: lets the page open a file. */
    class Files extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result, FileChooserParams params) {
            if (opening != null) opening.onReceiveValue(null);
            opening = result;
            // Any kind of file: phones disagree about what a .json is.
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            try {
                startActivityForResult(i, OPEN_FILE);
            } catch (ActivityNotFoundException e) {
                opening = null;
                say("This phone has no app for opening files.");
                return false;
            }
            return true;
        }
    }

    @Override
    protected void onActivityResult(int what, int result, Intent data) {
        Uri file = result == RESULT_OK && data != null ? data.getData() : null;
        if (what == OPEN_FILE && opening != null) {
            opening.onReceiveValue(file == null ? null : new Uri[] {file});
            opening = null;
        } else if (what == SAVE_FILE) {
            if (file != null && toSave != null) {
                try {
                    OutputStream out = getContentResolver().openOutputStream(file, "w");
                    try {
                        out.write(toSave.getBytes("UTF-8"));
                    } finally {
                        out.close();
                    }
                    say("Backup saved.");
                } catch (Exception e) {
                    say("The backup couldn't be saved there. Try somewhere else.");
                }
            }
            toSave = null;
        }
    }

    private void say(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    /** Only a voice that's on the phone itself, so it works with no signal. */
    private void startVoice() {
        speech = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS || speech == null) return;
                try {
                    Voice best = null;
                    Set<Voice> voices = speech.getVoices();
                    if (voices != null) for (Voice v : voices) if (usable(v) && (best == null || score(v) > score(best))) best = v;
                    if (best == null || speech.setVoice(best) != TextToSpeech.SUCCESS) return;
                    speech.setSpeechRate(0.95f);
                    canSpeak = true;
                    if (web != null) web.evaluateJavascript("window.dispatchEvent(new Event('coachvoice'))", null);
                } catch (RuntimeException e) {
                    // Some phones' voices are broken. The game does without.
                }
            }
        });
    }

    static boolean usable(Voice v) {
        return !v.isNetworkConnectionRequired() && "en".equals(v.getLocale().getLanguage())
                && (v.getFeatures() == null || !v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED));
    }

    static int score(Voice v) {
        return v.getQuality() + (Locale.UK.getCountry().equals(v.getLocale().getCountry()) ? 1000 : 0);
    }

    /** Back closes whatever is open. Otherwise it leaves the game where it is. */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.lastCoachBack && window.lastCoachBack())", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String closed) {
                if (!"true".equals(closed)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        state.putString("toSave", toSave);
    }

    @Override
    protected void onPause() {
        if (canSpeak) speech.stop();
        web.evaluateJavascript("window.lastCoachAway && lastCoachAway(true)", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.lastCoachAway && lastCoachAway(false)", null);
    }

    @Override
    protected void onDestroy() {
        canSpeak = false;
        if (speech != null) speech.shutdown();
        speech = null;
        web.destroy();
        web = null;
        super.onDestroy();
    }
}
