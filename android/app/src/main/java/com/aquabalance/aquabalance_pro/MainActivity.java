package com.aquabalance.aquabalance_pro;

import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.util.DisplayMetrics;
import android.util.Log;
import android.view.Display;
import android.view.Gravity;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.AcknowledgePurchaseResponseListener;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.ProductDetailsResponseListener;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesResponseListener;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryProductDetailsResult;
import com.android.billingclient.api.QueryPurchasesParams;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.initialization.InitializationStatus;
import com.google.android.gms.ads.initialization.OnInitializationCompleteListener;
import com.google.android.gms.ads.rewarded.RewardItem;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

import java.util.Collections;
import java.util.List;

public class MainActivity extends Activity {
    private static final String TAG = "AquaBalanceAdMob";

    // Official Google AdMob Demo Test Ad Unit IDs (used when isTesting = true)
    private static final String TEST_BANNER_UNIT_ID = "ca-app-pub-3940256099942544/6300978111";
    private static final String TEST_REWARDED_UNIT_ID = "ca-app-pub-3940256099942544/5224354917";

    // Google Play Billing v7 - $0.99 Lifetime Ad-Free Product ID
    private static final String PRODUCT_ID_LIFETIME_AD_FREE = "remove_ads_lifetime";
    private static final String PREFS_NAME = "aquabalance_prefs";
    private static final String KEY_LIFETIME_AD_FREE = "aqua_lifetime_ad_free";

    private FrameLayout rootLayout;
    private WebView webView;
    private FrameLayout bannerContainer;
    private AdView bannerAdView;
    private RewardedAd mRewardedAd;
    private boolean mIsLoadingRewarded = false;
    private boolean mPendingShowRewarded = false;

    private BillingClient billingClient;
    private ProductDetails lifetimeAdFreeProductDetails;
    private String formattedLifetimePrice = "$0.99";
    private boolean pendingLaunchPurchase = false;
    private boolean pendingRestoreQuery = false;

    private ValueCallback<Uri[]> uploadMessage;
    private final static int FILECHOOSER_RESULTCODE = 1;
    private final static int NOTIF_PERMISSION_REQ_CODE = 101;
    private final static int CAMERA_PERMISSION_REQ_CODE = 102;
    private final static String PERM_CAMERA = "android.permission.CAMERA";
    private final static String KEY_PENDING_CAMERA_URI = "pending_camera_photo_uri";
    private Uri pendingCameraPhotoUri;
    private WebChromeClient.FileChooserParams pendingFileChooserParams;

    private final static String CHANNEL_ONGOING_ID = "aquabalance_timer_ongoing";
    private final static String CHANNEL_ALARM_ID = "aquabalance_timer_alarm";
    private final static int NOTIF_ONGOING_ID = 1001;
    private final static int NOTIF_ALARM_ID = 1002;
    private final static String PERM_POST_NOTIFICATIONS = "android.permission.POST_NOTIFICATIONS";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (savedInstanceState != null) {
            String savedUri = savedInstanceState.getString(KEY_PENDING_CAMERA_URI);
            if (savedUri != null && !savedUri.isEmpty()) {
                try {
                    pendingCameraPhotoUri = Uri.parse(savedUri);
                } catch (Throwable ignored) {}
            }
        }
        enableImmersiveFullscreen();
        createNotificationChannels();
        initBillingClient();

        rootLayout = new FrameLayout(this);
        rootLayout.setLayoutParams(new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
        ));

        bannerContainer = new FrameLayout(this);
        bannerContainer.setBackgroundColor(Color.TRANSPARENT);
        bannerContainer.setPadding(0, 0, 0, 0);
        FrameLayout.LayoutParams bannerParams = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.WRAP_CONTENT,
            Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL
        );
        bannerParams.setMargins(0, 0, 0, 0);
        rootLayout.addView(bannerContainer, bannerParams);

        setupWebView();

        setContentView(rootLayout);
        enableImmersiveFullscreen();
    }

    private void setupWebView() {
        try {
            if (webView != null) {
                try {
                    rootLayout.removeView(webView);
                    webView.destroy();
                } catch (Throwable ignored) {}
                webView = null;
            }

            webView = new WebView(this);
            FrameLayout.LayoutParams webParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            );
            rootLayout.addView(webView, 0, webParams);

            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
            settings.setAllowFileAccess(true);
            settings.setAllowContentAccess(true);
            settings.setLoadWithOverviewMode(true);
            settings.setUseWideViewPort(true);
            settings.setMediaPlaybackRequiresUserGesture(false);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                webView.setForceDarkAllowed(false);
            }

            webView.addJavascriptInterface(new WebAppInterface(this), "AndroidBridge");

            webView.setWebViewClient(new WebViewClient() {
                @Override
                public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    boolean didCrash = false;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && detail != null) {
                        didCrash = detail.didCrash();
                    }
                    Log.e(TAG, "WebView render process gone (didCrash=" + didCrash + "), recovering...");
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            setupWebView();
                        }
                    });
                    return true;
                }
            });

            webView.setWebChromeClient(new WebChromeClient() {
                @Override
                public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> filePathCallback, FileChooserParams fileChooserParams) {
                    if (uploadMessage != null) {
                        try {
                            uploadMessage.onReceiveValue(null);
                        } catch (Throwable ignored) {}
                        uploadMessage = null;
                    }
                    uploadMessage = filePathCallback;

                    if (fileChooserParams != null && fileChooserParams.isCaptureEnabled()) {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                                && checkSelfPermission(PERM_CAMERA) != PackageManager.PERMISSION_GRANTED) {
                            pendingFileChooserParams = fileChooserParams;
                            try {
                                requestPermissions(new String[]{PERM_CAMERA}, CAMERA_PERMISSION_REQ_CODE);
                                return true;
                            } catch (Throwable t) {
                                Log.e(TAG, "Failed to request camera permission", t);
                                pendingFileChooserParams = null;
                            }
                        }
                        return launchCameraCaptureOrFallback(fileChooserParams);
                    }

                    return launchGalleryChooser(fileChooserParams);
                }
            });

            webView.loadUrl("file:///android_asset/index.html");
        } catch (Throwable t) {
            Log.e(TAG, "setupWebView error", t);
        }
    }

    private boolean launchCameraCaptureOrFallback(WebChromeClient.FileChooserParams params) {
        try {
            File dir = new File(getCacheDir(), "camera_captures");
            if (!dir.exists()) {
                dir.mkdirs();
            }
            cleanupOldCacheFiles(dir, 3);
            File photoFile = new File(dir, "capture_" + System.currentTimeMillis() + ".jpg");
            pendingCameraPhotoUri = FileProvider.getUriForFile(this, getPackageName() + ".fileprovider", photoFile);

            Intent camIntent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            camIntent.putExtra(MediaStore.EXTRA_OUTPUT, pendingCameraPhotoUri);
            camIntent.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivityForResult(camIntent, FILECHOOSER_RESULTCODE);
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "Camera capture failed, falling back to gallery chooser", t);
            pendingCameraPhotoUri = null;
            return launchGalleryChooser(params);
        }
    }

    private boolean launchGalleryChooser(WebChromeClient.FileChooserParams params) {
        try {
            Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("image/*");
            Intent chooser = Intent.createChooser(intent, "選擇試紙相片");
            startActivityForResult(chooser, FILECHOOSER_RESULTCODE);
            return true;
        } catch (Throwable t) {
            Log.e(TAG, "launchGalleryChooser fallback failed", t);
            try {
                if (params != null) {
                    startActivityForResult(params.createIntent(), FILECHOOSER_RESULTCODE);
                    return true;
                }
            } catch (Throwable t2) {
                Log.e(TAG, "params.createIntent() also failed", t2);
            }
            if (uploadMessage != null) {
                try {
                    uploadMessage.onReceiveValue(null);
                } catch (Throwable ignored) {}
                uploadMessage = null;
            }
            return false;
        }
    }

    private void cleanupOldCacheFiles(File dir, int keepCount) {
        try {
            File[] files = dir.listFiles();
            if (files == null || files.length <= keepCount) return;
            java.util.Arrays.sort(files, new java.util.Comparator<File>() {
                @Override
                public int compare(File a, File b) {
                    return Long.compare(a.lastModified(), b.lastModified());
                }
            });
            for (int i = 0; i < files.length - keepCount; i++) {
                files[i].delete();
            }
        } catch (Throwable ignored) {}
    }

    private Uri downscaleImageUriToCache(Uri sourceUri) {
        if (sourceUri == null) return null;
        InputStream exifStream = null;
        InputStream boundsStream = null;
        InputStream decodeStream = null;
        Bitmap decoded = null;
        Bitmap scaled = null;
        Bitmap rotated = null;
        FileOutputStream fos = null;
        try {
            int rotationDegrees = 0;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                try {
                    exifStream = getContentResolver().openInputStream(sourceUri);
                    if (exifStream != null) {
                        ExifInterface exif = new ExifInterface(exifStream);
                        int orientation = exif.getAttributeInt(
                            ExifInterface.TAG_ORIENTATION,
                            ExifInterface.ORIENTATION_NORMAL
                        );
                        if (orientation == ExifInterface.ORIENTATION_ROTATE_90) {
                            rotationDegrees = 90;
                        } else if (orientation == ExifInterface.ORIENTATION_ROTATE_180) {
                            rotationDegrees = 180;
                        } else if (orientation == ExifInterface.ORIENTATION_ROTATE_270) {
                            rotationDegrees = 270;
                        }
                        exifStream.close();
                        exifStream = null;
                    }
                } catch (Throwable ignored) {
                    try { if (exifStream != null) exifStream.close(); } catch (Throwable ignored2) {}
                    exifStream = null;
                }
            }

            BitmapFactory.Options boundsOpts = new BitmapFactory.Options();
            boundsOpts.inJustDecodeBounds = true;
            boundsStream = getContentResolver().openInputStream(sourceUri);
            if (boundsStream == null) return sourceUri;
            BitmapFactory.decodeStream(boundsStream, null, boundsOpts);
            boundsStream.close();
            boundsStream = null;

            int origW = boundsOpts.outWidth;
            int origH = boundsOpts.outHeight;
            if (origW <= 0 || origH <= 0) return sourceUri;

            int inSampleSize = 1;
            while ((origW / inSampleSize) > 1024 || (origH / inSampleSize) > 1024) {
                inSampleSize *= 2;
            }

            BitmapFactory.Options decodeOpts = new BitmapFactory.Options();
            decodeOpts.inJustDecodeBounds = false;
            decodeOpts.inSampleSize = inSampleSize;
            decodeOpts.inPreferredConfig = Bitmap.Config.ARGB_8888;
            decodeStream = getContentResolver().openInputStream(sourceUri);
            if (decodeStream == null) return sourceUri;
            decoded = BitmapFactory.decodeStream(decodeStream, null, decodeOpts);
            decodeStream.close();
            decodeStream = null;
            if (decoded == null) return sourceUri;

            Bitmap toSave = decoded;
            int maxDim = Math.max(decoded.getWidth(), decoded.getHeight());
            if (maxDim > 960) {
                float ratio = 960.0f / maxDim;
                int dstW = Math.max(1, Math.round(decoded.getWidth() * ratio));
                int dstH = Math.max(1, Math.round(decoded.getHeight() * ratio));
                scaled = Bitmap.createScaledBitmap(decoded, dstW, dstH, true);
                if (scaled != decoded) {
                    decoded.recycle();
                    decoded = null;
                    toSave = scaled;
                }
            }

            if (rotationDegrees != 0) {
                Matrix matrix = new Matrix();
                matrix.postRotate(rotationDegrees);
                rotated = Bitmap.createBitmap(toSave, 0, 0, toSave.getWidth(), toSave.getHeight(), matrix, true);
                if (rotated != toSave) {
                    toSave.recycle();
                    if (toSave == decoded) decoded = null;
                    if (toSave == scaled) scaled = null;
                    toSave = rotated;
                }
            }

            File dir = new File(getCacheDir(), "camera_captures");
            if (!dir.exists()) dir.mkdirs();
            cleanupOldCacheFiles(dir, 3);
            File outFile = new File(dir, "scan_ready_" + System.currentTimeMillis() + ".jpg");
            fos = new FileOutputStream(outFile);
            toSave.compress(Bitmap.CompressFormat.JPEG, 90, fos);
            fos.flush();
            fos.close();
            fos = null;

            toSave.recycle();
            decoded = null;
            scaled = null;
            rotated = null;

            return FileProvider.getUriForFile(this, getPackageName() + ".fileprovider", outFile);
        } catch (Throwable t) {
            Log.e(TAG, "downscaleImageUriToCache failed, using original URI", t);
            return sourceUri;
        } finally {
            try { if (exifStream != null) exifStream.close(); } catch (Throwable ignored) {}
            try { if (boundsStream != null) boundsStream.close(); } catch (Throwable ignored) {}
            try { if (decodeStream != null) decodeStream.close(); } catch (Throwable ignored) {}
            try { if (fos != null) fos.close(); } catch (Throwable ignored) {}
            try { if (decoded != null && !decoded.isRecycled()) decoded.recycle(); } catch (Throwable ignored) {}
            try { if (scaled != null && !scaled.isRecycled()) scaled.recycle(); } catch (Throwable ignored) {}
            try { if (rotated != null && !rotated.isRecycled()) rotated.recycle(); } catch (Throwable ignored) {}
        }
    }

    private AdSize getAdaptiveBannerAdSize() {
        try {
            Display display = getWindowManager().getDefaultDisplay();
            DisplayMetrics outMetrics = new DisplayMetrics();
            display.getMetrics(outMetrics);
            float widthPixels = outMetrics.widthPixels;
            float density = outMetrics.density;
            int adWidth = (int) (widthPixels / density);
            return AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, adWidth);
        } catch (Throwable t) {
            return AdSize.BANNER;
        }
    }

    private String escapeJsonString(String input) {
        if (input == null) return "";
        return input.replace("\\", "\\\\")
                    .replace("\"", "\\\"")
                    .replace("\n", " ")
                    .replace("\r", " ");
    }

    private void emitJsAdMobEvent(final String eventName, final String jsonPayload) {
        if (webView == null) return;
        webView.post(new Runnable() {
            @Override
            public void run() {
                String safePayload = jsonPayload != null ? jsonPayload : "{}";
                String js = "if(window.App && window.App.onNativeAdMobEvent){window.App.onNativeAdMobEvent('"
                    + eventName + "', " + safePayload + ");}";
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
                    webView.evaluateJavascript(js, null);
                } else {
                    webView.loadUrl("javascript:" + js);
                }
            }
        });
    }

    private void emitJsBillingEvent(final String eventName, final String jsonPayload) {
        if (webView == null) return;
        webView.post(new Runnable() {
            @Override
            public void run() {
                String safePayload = jsonPayload != null ? jsonPayload : "{}";
                String js = "if(window.App && window.App.onNativeBillingEvent){window.App.onNativeBillingEvent('"
                    + eventName + "', " + safePayload + ");}";
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
                    webView.evaluateJavascript(js, null);
                } else {
                    webView.loadUrl("javascript:" + js);
                }
            }
        });
    }

    private boolean isLifetimeAdFreeStored() {
        try {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            return prefs.getBoolean(KEY_LIFETIME_AD_FREE, false);
        } catch (Throwable t) {
            return false;
        }
    }

    private void setLifetimeAdFreeStored(boolean owned) {
        try {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            prefs.edit().putBoolean(KEY_LIFETIME_AD_FREE, owned).apply();
        } catch (Throwable ignored) {}
    }

    private void hideBannerAdInternal() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    if (bannerAdView != null) {
                        bannerContainer.removeAllViews();
                        bannerAdView.destroy();
                        bannerAdView = null;
                    }
                } catch (Throwable t) {
                    Log.e(TAG, "hideBannerAdInternal error", t);
                }
            }
        });
    }

    private void grantLifetimeAdFree(boolean restored) {
        setLifetimeAdFreeStored(true);
        hideBannerAdInternal();
        emitJsBillingEvent("purchaseSuccess",
            "{\"productId\":\"" + PRODUCT_ID_LIFETIME_AD_FREE + "\",\"restored\":" + restored + "}");
    }

    private void initBillingClient() {
        try {
            billingClient = BillingClient.newBuilder(this)
                .setListener(new PurchasesUpdatedListener() {
                    @Override
                    public void onPurchasesUpdated(BillingResult billingResult, List<Purchase> purchases) {
                        try {
                            int code = billingResult.getResponseCode();
                            if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
                                handlePurchases(purchases, false);
                            } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
                                emitJsBillingEvent("purchaseCancelled", "{}");
                            } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                                grantLifetimeAdFree(true);
                            } else {
                                emitJsBillingEvent("purchaseError",
                                    "{\"code\":" + code + ",\"message\":\"" + escapeJsonString(billingResult.getDebugMessage()) + "\"}");
                            }
                        } catch (Throwable t) {
                            Log.e(TAG, "onPurchasesUpdated error", t);
                        }
                    }
                })
                .enablePendingPurchases(
                    PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()
                )
                .enableAutoServiceReconnection()
                .build();

            connectBillingClient();
        } catch (Throwable t) {
            Log.e(TAG, "initBillingClient error", t);
        }
    }

    private void connectBillingClient() {
        try {
            if (billingClient == null) return;
            billingClient.startConnection(new BillingClientStateListener() {
                @Override
                public void onBillingSetupFinished(BillingResult billingResult) {
                    try {
                        if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                            queryLifetimeProductDetails();
                            queryOwnedPurchases(pendingRestoreQuery);
                            pendingRestoreQuery = false;
                        } else {
                            Log.w(TAG, "Billing setup failed: " + billingResult.getDebugMessage());
                            if (pendingLaunchPurchase) {
                                pendingLaunchPurchase = false;
                                emitJsBillingEvent("purchaseError",
                                    "{\"code\":" + billingResult.getResponseCode() + ",\"message\":\"" + escapeJsonString(billingResult.getDebugMessage()) + "\"}");
                            }
                            if (pendingRestoreQuery) {
                                pendingRestoreQuery = false;
                                emitJsBillingEvent("restoreResult", "{\"owned\":" + isLifetimeAdFreeStored() + "}");
                            }
                        }
                    } catch (Throwable t) {
                        Log.e(TAG, "onBillingSetupFinished error", t);
                    }
                }

                @Override
                public void onBillingServiceDisconnected() {
                    Log.w(TAG, "Billing service disconnected");
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "connectBillingClient error", t);
        }
    }

    private void queryLifetimeProductDetails() {
        try {
            if (billingClient == null || !billingClient.isReady()) return;
            QueryProductDetailsParams.Product product = QueryProductDetailsParams.Product.newBuilder()
                .setProductId(PRODUCT_ID_LIFETIME_AD_FREE)
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(product))
                .build();

            billingClient.queryProductDetailsAsync(params, new ProductDetailsResponseListener() {
                @Override
                public void onProductDetailsResponse(BillingResult billingResult, QueryProductDetailsResult productDetailsResult) {
                    try {
                        List<ProductDetails> productDetailsList = productDetailsResult != null ? productDetailsResult.getProductDetailsList() : null;
                        if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK
                                && productDetailsList != null && !productDetailsList.isEmpty()) {
                            lifetimeAdFreeProductDetails = productDetailsList.get(0);
                            ProductDetails.OneTimePurchaseOfferDetails offer = lifetimeAdFreeProductDetails.getOneTimePurchaseOfferDetails();
                            if (offer != null && offer.getFormattedPrice() != null) {
                                formattedLifetimePrice = offer.getFormattedPrice();
                            }
                            emitJsBillingEvent("billingReady",
                                "{\"price\":\"" + escapeJsonString(formattedLifetimePrice) + "\",\"owned\":" + isLifetimeAdFreeStored() + "}");
                            if (pendingLaunchPurchase) {
                                pendingLaunchPurchase = false;
                                launchLifetimePurchaseFlow();
                            }
                        } else if (pendingLaunchPurchase) {
                            pendingLaunchPurchase = false;
                            emitJsBillingEvent("purchaseError",
                                "{\"code\":" + billingResult.getResponseCode() + ",\"message\":\"Product unavailable in Google Play\"}");
                        }
                    } catch (Throwable t) {
                        Log.e(TAG, "onProductDetailsResponse error", t);
                    }
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "queryLifetimeProductDetails error", t);
        }
    }

    private void launchLifetimePurchaseFlow() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    if (billingClient == null || !billingClient.isReady()) {
                        pendingLaunchPurchase = true;
                        connectBillingClient();
                        return;
                    }
                    if (lifetimeAdFreeProductDetails == null) {
                        pendingLaunchPurchase = true;
                        queryLifetimeProductDetails();
                        return;
                    }
                    BillingFlowParams.ProductDetailsParams productDetailsParams =
                        BillingFlowParams.ProductDetailsParams.newBuilder()
                            .setProductDetails(lifetimeAdFreeProductDetails)
                            .build();
                    BillingFlowParams billingFlowParams = BillingFlowParams.newBuilder()
                        .setProductDetailsParamsList(Collections.singletonList(productDetailsParams))
                        .build();
                    BillingResult result = billingClient.launchBillingFlow(MainActivity.this, billingFlowParams);
                    if (result.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                        emitJsBillingEvent("purchaseError",
                            "{\"code\":" + result.getResponseCode() + ",\"message\":\"" + escapeJsonString(result.getDebugMessage()) + "\"}");
                    }
                } catch (Throwable t) {
                    Log.e(TAG, "launchLifetimePurchaseFlow error", t);
                    emitJsBillingEvent("purchaseError",
                        "{\"code\":-1,\"message\":\"" + escapeJsonString(t.getMessage()) + "\"}");
                }
            }
        });
    }

    private void handlePurchases(List<Purchase> purchases, final boolean isRestore) {
        try {
            boolean foundOwned = false;
            for (Purchase purchase : purchases) {
                if (purchase.getProducts().contains(PRODUCT_ID_LIFETIME_AD_FREE)
                        && purchase.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                    foundOwned = true;
                    if (!purchase.isAcknowledged()) {
                        AcknowledgePurchaseParams ackParams = AcknowledgePurchaseParams.newBuilder()
                            .setPurchaseToken(purchase.getPurchaseToken())
                            .build();
                        billingClient.acknowledgePurchase(ackParams, new AcknowledgePurchaseResponseListener() {
                            @Override
                            public void onAcknowledgePurchaseResponse(BillingResult ackResult) {
                                Log.d(TAG, "Acknowledge purchase result: " + ackResult.getResponseCode());
                            }
                        });
                    }
                    grantLifetimeAdFree(isRestore);
                    break;
                }
            }
            if (isRestore && !foundOwned && !isLifetimeAdFreeStored()) {
                emitJsBillingEvent("restoreResult", "{\"owned\":false}");
            }
        } catch (Throwable t) {
            Log.e(TAG, "handlePurchases error", t);
        }
    }

    private void queryOwnedPurchases(final boolean isUserRestore) {
        try {
            if (billingClient == null || !billingClient.isReady()) {
                if (isUserRestore) {
                    pendingRestoreQuery = true;
                    connectBillingClient();
                }
                return;
            }
            QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
            billingClient.queryPurchasesAsync(params, new PurchasesResponseListener() {
                @Override
                public void onQueryPurchasesResponse(BillingResult billingResult, List<Purchase> purchases) {
                    try {
                        if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) {
                            handlePurchases(purchases, isUserRestore);
                            if (isUserRestore) {
                                boolean hasOwned = isLifetimeAdFreeStored();
                                if (hasOwned) {
                                    emitJsBillingEvent("restoreResult", "{\"owned\":true}");
                                }
                            }
                        } else if (isUserRestore) {
                            emitJsBillingEvent("restoreResult", "{\"owned\":" + isLifetimeAdFreeStored() + "}");
                        }
                    } catch (Throwable t) {
                        Log.e(TAG, "onQueryPurchasesResponse error", t);
                    }
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "queryOwnedPurchases error", t);
        }
    }

    private void showLoadedRewardedAdNow() {
        if (mRewardedAd == null) return;
        RewardedAd adToShow = mRewardedAd;
        mRewardedAd = null;
        mPendingShowRewarded = false;

        adToShow.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdShowedFullScreenContent() {
                Log.d(TAG, "Rewarded video showed full screen");
                emitJsAdMobEvent("onRewardedVideoAdShowed", "{}");
            }

            @Override
            public void onAdFailedToShowFullScreenContent(AdError adError) {
                Log.e(TAG, "Rewarded video failed to show: code=" + adError.getCode() + ", msg=" + adError.getMessage());
                emitJsAdMobEvent("onRewardedVideoAdFailedToShow",
                    "{\"code\":" + adError.getCode() + ",\"message\":\"" + escapeJsonString(adError.getMessage()) + "\"}");
            }

            @Override
            public void onAdDismissedFullScreenContent() {
                Log.d(TAG, "Rewarded video dismissed");
                emitJsAdMobEvent("onRewardedVideoAdDismissed", "{}");
            }
        });

        adToShow.show(MainActivity.this, new OnUserEarnedRewardListener() {
            @Override
            public void onUserEarnedReward(RewardItem rewardItem) {
                int amount = rewardItem != null ? rewardItem.getAmount() : 5;
                String type = rewardItem != null && rewardItem.getType() != null ? rewardItem.getType() : "scan_quota";
                Log.d(TAG, "User earned reward: amount=" + amount + ", type=" + type);
                emitJsAdMobEvent("onRewarded",
                    "{\"type\":\"" + escapeJsonString(type) + "\",\"amount\":" + amount + "}");
            }
        });
    }

    private void createNotificationChannels() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm == null) return;

                NotificationChannel ongoingChannel = new NotificationChannel(
                    CHANNEL_ONGOING_ID,
                    "AquaBalance 循環倒數常駐通知",
                    NotificationManager.IMPORTANCE_LOW
                );
                ongoingChannel.setDescription("顯示水泵加藥循環剩餘時間");
                ongoingChannel.setSound(null, null);
                ongoingChannel.enableVibration(false);
                nm.createNotificationChannel(ongoingChannel);

                NotificationChannel alarmChannel = new NotificationChannel(
                    CHANNEL_ALARM_ID,
                    "AquaBalance 循環完成提醒",
                    NotificationManager.IMPORTANCE_HIGH
                );
                alarmChannel.setDescription("當水泵循環倒數歸零時發出聲音與震動提醒");
                alarmChannel.enableVibration(true);
                alarmChannel.setVibrationPattern(new long[]{0, 350, 150, 350, 150, 500});
                nm.createNotificationChannel(alarmChannel);
            }
        } catch (Throwable t) {
            Log.e(TAG, "createNotificationChannels error", t);
        }
    }

    private PendingIntent getLaunchPendingIntent() {
        Intent intent = new Intent(this, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        return PendingIntent.getActivity(this, 0, intent, flags);
    }

    public class WebAppInterface {
        Context mContext;

        WebAppInterface(Context c) {
            mContext = c;
        }

        @JavascriptInterface
        public boolean hasNotificationPermission() {
            if (Build.VERSION.SDK_INT >= 33) {
                return checkSelfPermission(PERM_POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
            }
            return true;
        }

        @JavascriptInterface
        public void requestNotificationPermission() {
            if (Build.VERSION.SDK_INT >= 33) {
                if (checkSelfPermission(PERM_POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    requestPermissions(new String[]{PERM_POST_NOTIFICATIONS}, NOTIF_PERMISSION_REQ_CODE);
                    return;
                }
            }
            notifyJsPermissionResult(true);
        }

        @JavascriptInterface
        public void updateTimerNotification(String title, String body, int progress, int maxProgress) {
            try {
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(PERM_POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    return;
                }
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm == null) return;

                Notification.Builder builder;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    builder = new Notification.Builder(mContext, CHANNEL_ONGOING_ID);
                } else {
                    builder = new Notification.Builder(mContext);
                }

                builder.setContentTitle(title)
                       .setContentText(body)
                       .setSmallIcon(R.mipmap.ic_launcher)
                       .setOngoing(true)
                       .setOnlyAlertOnce(true)
                       .setContentIntent(getLaunchPendingIntent());

                if (maxProgress > 0) {
                    builder.setProgress(maxProgress, progress, false);
                }

                nm.notify(NOTIF_ONGOING_ID, builder.build());
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void completeTimerNotification(String title, String body) {
            try {
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) {
                    nm.cancel(NOTIF_ONGOING_ID);

                    if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(PERM_POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) {
                        Notification.Builder builder;
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                            builder = new Notification.Builder(mContext, CHANNEL_ALARM_ID);
                        } else {
                            builder = new Notification.Builder(mContext)
                                .setPriority(Notification.PRIORITY_HIGH)
                                .setDefaults(Notification.DEFAULT_ALL);
                        }

                        builder.setContentTitle(title)
                               .setContentText(body)
                               .setSmallIcon(R.mipmap.ic_launcher)
                               .setAutoCancel(true)
                               .setOngoing(false)
                               .setContentIntent(getLaunchPendingIntent());

                        nm.notify(NOTIF_ALARM_ID, builder.build());
                    }
                }

                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v != null && v.hasVibrator()) {
                    long[] pattern = new long[]{0, 350, 150, 350, 150, 500};
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        v.vibrate(VibrationEffect.createWaveform(pattern, -1));
                    } else {
                        v.vibrate(pattern, -1);
                    }
                }
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void cancelTimerNotification() {
            try {
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) {
                    nm.cancel(NOTIF_ONGOING_ID);
                }
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public boolean initializeAdMob(final boolean initializeForTesting) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        MobileAds.initialize(MainActivity.this, new OnInitializationCompleteListener() {
                            @Override
                            public void onInitializationComplete(InitializationStatus initializationStatus) {
                                Log.d(TAG, "AdMob MobileAds.initialize completed (isTesting=" + initializeForTesting + ")");
                            }
                        });
                    } catch (Throwable t) {
                        Log.e(TAG, "MobileAds.initialize error", t);
                    }
                }
            });
            return true;
        }

        @JavascriptInterface
        public boolean showBannerAd(final String adUnitId, final String position, final boolean isTesting) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (bannerAdView != null) {
                            bannerContainer.removeAllViews();
                            bannerAdView.destroy();
                            bannerAdView = null;
                        }

                        if (isLifetimeAdFreeStored()) {
                            Log.d(TAG, "Banner Ad skipped (Lifetime Ad-Free active)");
                            return;
                        }

                        if (!isTesting && (adUnitId == null || adUnitId.trim().isEmpty())) {
                            Log.d(TAG, "Banner Ad hidden cleanly (empty adUnitId)");
                            return;
                        }

                        String effectiveUnitId = isTesting ? TEST_BANNER_UNIT_ID : adUnitId;
                        Log.d(TAG, "Loading Banner Ad: unitId=" + effectiveUnitId + " (isTesting=" + isTesting + ", pos=" + position + ")");

                        bannerAdView = new AdView(MainActivity.this);
                        bannerAdView.setAdUnitId(effectiveUnitId);
                        bannerAdView.setAdSize(getAdaptiveBannerAdSize());
                        bannerAdView.setAdListener(new AdListener() {
                            @Override
                            public void onAdLoaded() {
                                Log.d(TAG, "Banner Ad loaded successfully!");
                                emitJsAdMobEvent("bannerAdLoaded", "{\"adUnitId\":\"" + escapeJsonString(effectiveUnitId) + "\"}");
                            }

                            @Override
                            public void onAdFailedToLoad(LoadAdError adError) {
                                Log.e(TAG, "Banner Ad failed to load: code=" + adError.getCode() + ", message=" + adError.getMessage());
                                emitJsAdMobEvent("bannerAdFailedToLoad",
                                    "{\"code\":" + adError.getCode() + ",\"message\":\"" + escapeJsonString(adError.getMessage()) + "\"}");
                            }
                        });

                        FrameLayout.LayoutParams params = new FrameLayout.LayoutParams(
                            ViewGroup.LayoutParams.WRAP_CONTENT,
                            ViewGroup.LayoutParams.WRAP_CONTENT,
                            Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL
                        );
                        bannerContainer.addView(bannerAdView, params);

                        AdRequest adRequest = new AdRequest.Builder().build();
                        bannerAdView.loadAd(adRequest);
                    } catch (Throwable t) {
                        Log.e(TAG, "showBannerAd exception", t);
                        emitJsAdMobEvent("bannerAdFailedToLoad",
                            "{\"code\":-1,\"message\":\"" + escapeJsonString(t.getMessage()) + "\"}");
                    }
                }
            });
            return true;
        }

        @JavascriptInterface
        public boolean hideBannerAd() {
            hideBannerAdInternal();
            return true;
        }

        @JavascriptInterface
        public boolean isLifetimeAdFreeNative() {
            return isLifetimeAdFreeStored();
        }

        @JavascriptInterface
        public String getLifetimeAdFreePrice() {
            return formattedLifetimePrice;
        }

        @JavascriptInterface
        public boolean purchaseLifetimeAdFree(final String productId) {
            launchLifetimePurchaseFlow();
            return true;
        }

        @JavascriptInterface
        public boolean restorePurchases() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    queryOwnedPurchases(true);
                }
            });
            return true;
        }

        @JavascriptInterface
        public boolean prepareRewardVideoAd(final String adUnitId, final boolean isTesting) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        String effectiveUnitId = isTesting ? TEST_REWARDED_UNIT_ID : adUnitId;
                        Log.d(TAG, "Preparing Rewarded Video Ad: unitId=" + effectiveUnitId + " (isTesting=" + isTesting + ")");
                        mIsLoadingRewarded = true;

                        AdRequest adRequest = new AdRequest.Builder().build();
                        RewardedAd.load(MainActivity.this, effectiveUnitId, adRequest, new RewardedAdLoadCallback() {
                            @Override
                            public void onAdLoaded(RewardedAd rewardedAd) {
                                Log.d(TAG, "Rewarded Video Ad loaded successfully!");
                                mRewardedAd = rewardedAd;
                                mIsLoadingRewarded = false;
                                emitJsAdMobEvent("onRewardedVideoAdLoaded", "{\"adUnitId\":\"" + escapeJsonString(effectiveUnitId) + "\"}");

                                if (mPendingShowRewarded) {
                                    showLoadedRewardedAdNow();
                                }
                            }

                            @Override
                            public void onAdFailedToLoad(LoadAdError loadAdError) {
                                Log.e(TAG, "Rewarded Video Ad failed to load: code=" + loadAdError.getCode() + ", msg=" + loadAdError.getMessage());
                                mRewardedAd = null;
                                mIsLoadingRewarded = false;
                                mPendingShowRewarded = false;
                                emitJsAdMobEvent("onRewardedVideoAdFailedToLoad",
                                    "{\"code\":" + loadAdError.getCode() + ",\"message\":\"" + escapeJsonString(loadAdError.getMessage()) + "\"}");
                            }
                        });
                    } catch (Throwable t) {
                        Log.e(TAG, "prepareRewardVideoAd exception", t);
                        mIsLoadingRewarded = false;
                        mPendingShowRewarded = false;
                        emitJsAdMobEvent("onRewardedVideoAdFailedToLoad",
                            "{\"code\":-1,\"message\":\"" + escapeJsonString(t.getMessage()) + "\"}");
                    }
                }
            });
            return true;
        }

        @JavascriptInterface
        public boolean showRewardVideoAd(final String adUnitId) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (mRewardedAd != null) {
                            showLoadedRewardedAdNow();
                        } else if (mIsLoadingRewarded) {
                            Log.d(TAG, "Rewarded Ad is currently loading; will show immediately when onAdLoaded fires.");
                            mPendingShowRewarded = true;
                        } else {
                            emitJsAdMobEvent("onRewardedVideoAdFailedToShow",
                                "{\"code\":-2,\"message\":\"Rewarded Ad not ready\"}");
                        }
                    } catch (Throwable t) {
                        Log.e(TAG, "showRewardVideoAd exception", t);
                        emitJsAdMobEvent("onRewardedVideoAdFailedToShow",
                            "{\"code\":-1,\"message\":\"" + escapeJsonString(t.getMessage()) + "\"}");
                    }
                }
            });
            return true;
        }
    }

    private void notifyJsPermissionResult(final boolean granted) {
        if (webView == null) return;
        webView.post(new Runnable() {
            @Override
            public void run() {
                String js = "if(window.App && window.App.onNativePermissionResult){window.App.onNativePermissionResult(" + granted + ");}";
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
                    webView.evaluateJavascript(js, null);
                } else {
                    webView.loadUrl("javascript:" + js);
                }
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (pendingCameraPhotoUri != null) {
            outState.putString(KEY_PENDING_CAMERA_URI, pendingCameraPhotoUri.toString());
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == NOTIF_PERMISSION_REQ_CODE) {
            boolean granted = grantResults != null && grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            notifyJsPermissionResult(granted);
        } else if (requestCode == CAMERA_PERMISSION_REQ_CODE) {
            boolean granted = grantResults != null && grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            WebChromeClient.FileChooserParams params = pendingFileChooserParams;
            pendingFileChooserParams = null;
            if (granted) {
                launchCameraCaptureOrFallback(params);
            } else {
                launchGalleryChooser(params);
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILECHOOSER_RESULTCODE) {
            try {
                if (uploadMessage != null) {
                    Uri[] results = null;
                    if (resultCode == Activity.RESULT_OK) {
                        Uri pickedUri = null;
                        if (data != null && data.getData() != null) {
                            pickedUri = data.getData();
                        } else if (data != null && data.getClipData() != null && data.getClipData().getItemCount() > 0) {
                            pickedUri = data.getClipData().getItemAt(0).getUri();
                        } else if (pendingCameraPhotoUri != null) {
                            pickedUri = pendingCameraPhotoUri;
                        }
                        if (pickedUri != null) {
                            Uri safeUri = downscaleImageUriToCache(pickedUri);
                            if (safeUri != null) {
                                results = new Uri[]{safeUri};
                            }
                        }
                    }
                    uploadMessage.onReceiveValue(results);
                }
            } catch (Throwable t) {
                Log.e(TAG, "onActivityResult file chooser error", t);
                try {
                    if (uploadMessage != null) {
                        uploadMessage.onReceiveValue(null);
                    }
                } catch (Throwable ignored) {}
            } finally {
                uploadMessage = null;
                pendingCameraPhotoUri = null;
            }
        }
    }

    private void enableImmersiveFullscreen() {
        try {
            Window window = getWindow();
            if (window == null) return;

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams lp = window.getAttributes();
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                window.setAttributes(lp);
            }

            WindowCompat.setDecorFitsSystemWindows(window, false);
            WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, window.getDecorView());
            if (controller != null) {
                controller.hide(WindowInsetsCompat.Type.systemBars());
                controller.setSystemBarsBehavior(
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                );
            }
        } catch (Throwable t) {
            Log.e(TAG, "enableImmersiveFullscreen error", t);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveFullscreen();
        }
    }

    @Override
    protected void onPause() {
        if (bannerAdView != null) {
            bannerAdView.pause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        enableImmersiveFullscreen();
        if (bannerAdView != null) {
            bannerAdView.resume();
        }
    }

    @Override
    protected void onDestroy() {
        try {
            if (bannerAdView != null) {
                bannerAdView.destroy();
                bannerAdView = null;
            }
        } catch (Throwable ignored) {}
        try {
            if (billingClient != null) {
                billingClient.endConnection();
                billingClient = null;
            }
        } catch (Throwable ignored) {}
        try {
            if (webView != null) {
                webView.destroy();
                webView = null;
            }
        } catch (Throwable ignored) {}
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
