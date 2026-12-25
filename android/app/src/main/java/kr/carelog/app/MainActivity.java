package kr.carelog.app;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.NotificationManager;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.IntentSender;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;
import com.google.android.gms.auth.GoogleAuthUtil;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.common.api.Scope;
import java.util.Collections;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html";
    /** 이 앱이 만든 파일에만 접근하는 권한입니다. 드라이브의 다른 파일은 볼 수 없습니다. */
    private static final String SCOPE = "https://www.googleapis.com/auth/drive.file";
    private static final int ASK_GOOGLE = 1, ASK_NOTIFY = 2;

    private WebView web;
    private boolean ready, openCheck;
    private int top, bottom, tokenId;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        openCheck = getIntent().getBooleanExtra("check", false);
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);

        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        FrameLayout root = new FrameLayout(this);
        root.addView(web);
        setContentView(root);
        root.setOnApplyWindowInsetsListener((v, in) -> {
            float d = getResources().getDisplayMetrics().density;
            int ime = 0;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                top = Math.round(bars.top / d);
                bottom = Math.round(bars.bottom / d);
                ime = in.getInsets(WindowInsets.Type.ime()).bottom;
            } else {
                top = Math.round(in.getSystemWindowInsetTop() / d);
                bottom = Math.round(in.getStableInsetBottom() / d);
                if (in.getSystemWindowInsetBottom() > in.getStableInsetBottom()) ime = in.getSystemWindowInsetBottom();
            }
            v.setPadding(0, 0, 0, ime);
            if (ime > 0) bottom = 0;
            sendInsets();
            return in;
        });

        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(Math.min(130, Math.round(getResources().getConfiguration().fontScale * 100)));
        WebViewAssetLoader assets = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return assets.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                leave(r.getUrl());
                return true;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                ready = true;
                sendInsets();
                if (openCheck) js("openCheck()");
                openCheck = false;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsConfirm(WebView v, String url, String text, JsResult r) {
                new AlertDialog.Builder(MainActivity.this).setMessage(text)
                        .setPositiveButton("네", (d, w) -> r.confirm()).setNegativeButton("아니요", (d, w) -> r.cancel())
                        .setOnCancelListener(d -> r.cancel()).show();
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Native");
        web.loadUrl(HOME);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        Reminder.schedule(this);
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (!i.getBooleanExtra("check", false)) return;
        if (ready) js("openCheck()"); else openCheck = true;
    }

    @Override
    protected void onResume() {
        super.onResume();
        getSystemService(NotificationManager.class).cancelAll();
        if (ready) js("wake()");
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    @android.annotation.SuppressLint("GestureBackNavigation") // 안드로이드 12 이하용. 13부터는 위에서 등록한 콜백을 씁니다.
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        back();
    }

    private void back() {
        web.evaluateJavascript("window.goBackOne ? goBackOne() : false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    private void js(String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private void sendInsets() {
        if (ready) js("document.documentElement.style.setProperty('--st','" + top + "px');document.documentElement.style.setProperty('--sb','" + bottom + "px')");
    }

    private void leave(Uri u) {
        try {
            if ("tel".equals(u.getScheme())) startActivity(new Intent(Intent.ACTION_DIAL, u));
            else if ("https".equals(u.getScheme()) && "docs.google.com".equals(u.getHost())) startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (Exception e) {
            js("notice('열 수 있는 앱이 없어요')");
        }
    }

    // ---------- 구글 연결 ----------
    private void answer(int id, String token, String error) {
        js("onToken(" + id + "," + (token == null ? "null" : JSONObject.quote(token)) + "," + JSONObject.quote(error == null ? "" : error) + ")");
    }

    private static String why(Exception e) {
        if (!(e instanceof ApiException)) return "unknown";
        int code = ((ApiException) e).getStatusCode();
        String m = String.valueOf(e.getMessage());
        if (code == 16) return "cancel";
        if (code == 7) return "network";
        if (code == 10 || m.contains("28444") || m.contains("UNREGISTERED") || m.contains("onsole")) return "setup";
        return "code " + code;
    }

    private void authorize(int id, boolean ask) {
        AuthorizationRequest req = AuthorizationRequest.builder().setRequestedScopes(Collections.singletonList(new Scope(SCOPE))).build();
        Identity.getAuthorizationClient(this).authorize(req).addOnSuccessListener(r -> {
            if (!r.hasResolution()) {
                answer(id, r.getAccessToken(), null);
            } else if (!ask) {
                answer(id, null, "login");
            } else {
                try {
                    tokenId = id;
                    startIntentSenderForResult(r.getPendingIntent().getIntentSender(), ASK_GOOGLE, null, 0, 0, 0);
                } catch (IntentSender.SendIntentException e) {
                    answer(id, null, "unknown");
                }
            }
        }).addOnFailureListener(e -> answer(id, null, why(e)));
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != ASK_GOOGLE) return;
        try {
            AuthorizationResult r = Identity.getAuthorizationClient(this).getAuthorizationResultFromIntent(data);
            answer(tokenId, r.getAccessToken(), r.getAccessToken() == null ? "cancel" : null);
        } catch (ApiException e) {
            answer(tokenId, null, why(e));
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] p, int[] got) {
        super.onRequestPermissionsResult(code, p, got);
        if (code == ASK_NOTIFY) js("onNotify(" + (got.length > 0 && got[0] == PackageManager.PERMISSION_GRANTED) + ")");
    }

    /** 앱 안에 들어 있는 화면만 부를 수 있습니다. 외부 페이지는 열지 않습니다. */
    private final class Bridge {
        @JavascriptInterface
        public String get(String key) { return Store.get(MainActivity.this, key); }

        @JavascriptInterface
        public boolean put(String key, String value) { return Store.put(MainActivity.this, key, value); }

        @JavascriptInterface
        public void token(int id, boolean ask) { runOnUiThread(() -> authorize(id, ask)); }

        @JavascriptInterface
        public void forget(String token) {
            new Thread(() -> { try { GoogleAuthUtil.clearToken(MainActivity.this, token); } catch (Exception ignored) { } }).start();
        }

        @JavascriptInterface
        public void tick() { runOnUiThread(() -> web.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)); }

        @JavascriptInterface
        public void copy(String text) {
            runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("케어로그", text)));
        }

        @JavascriptInterface
        public void print(String name) {
            runOnUiThread(() -> getSystemService(PrintManager.class).print(name, web.createPrintDocumentAdapter(name),
                    new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build()));
        }

        @JavascriptInterface
        public void remind(boolean on) {
            runOnUiThread(() -> {
                Reminder.schedule(MainActivity.this);
                if (!on) return;
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, ASK_NOTIFY);
                else js("onNotify(" + getSystemService(NotificationManager.class).areNotificationsEnabled() + ")");
            });
        }
    }
}
