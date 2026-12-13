# AquaBalance Pro — 水質化學平衡管理師 (v1.1.7)

**AquaBalance Pro** (`com.aquabalance.aquabalance_pro`) 是一款專為泳池 (Swimming Pool)、游泳訓練池 (Swim Spa) 與溫水按摩池 (Hot Tub) 設計的離線水質化學平衡與智慧加藥處方系統。

## 核心特色
- **水質健康綜合評分 & LSI 飽和指數引擎**：離線計算 Langelier Saturation Index (LSI)，即時評估腐蝕、平衡或結垢風險。
- **EASYTEST 7 合 1 試紙智慧比色掃描**：採用 CIEDE2000 色差感知演算法、全自動 7 色塊定位、自動翻轉偵測與白平衡校正。
- **科學順序加藥處方與水泵循環倒數計時**：依水體水量與個人庫存藥劑自動計算精準克數 / 毫升數，並結合 Android 原生常駐進度通知與完成震動提醒。
- **完全語系分離與系統語言自動辨識 (Full i18n)**：支援繁體中文 (`zh-TW`) 與英文 (`en`) 自動偵測與一鍵切換，並支援公制 / 美制單位雙向換算。
- **深色 / 淺色主題手動切換 (Light / Dark Mode)**：預設淺色模式，支援頂部導覽列與側邊選單一鍵切換並記憶偏好。
- **Android 原生整合 (Target SDK 36 / Min SDK 24)**：支援沉浸式全螢幕 (Immersive Sticky Fullscreen)、FileProvider 相機拍照與自動 EXIF 旋轉／縮圖快取、WebView 渲染進程異常自動恢復、Google AdMob 測試廣告整合與 Google Play Billing v8 買斷去廣告架構。

---

## 快速開始 (Quick Start)

### 1. 本機 Web 預覽
使用內建 PowerShell 靜態伺服器即可在瀏覽器預覽前端介面：
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```
接著開啟 `http://127.0.0.1:8080/`。

### 2. Android Debug 建置
不需任何簽章金鑰即可直接建置測試版 APK：
```powershell
cd android
.\gradlew.bat assembleDebug
```

### 3. Android Release 建置
```powershell
cd android
.\gradlew.bat clean bundleRelease
```
或使用根目錄腳本同步資源並建置 Release APK / AAB：
```powershell
powershell -ExecutionPolicy Bypass -File .\build_release.ps1
```

---

## 上架生產環境設定 (Configuration for Production)

本公開版本已移除所有私人簽章金鑰與正式廣告 ID，預設使用 **Google 官方 AdMob 測試 ID** (`ca-app-pub-3940256099942544~3347511713`)。發布至 Google Play 前請依序完成以下設定：

1. **替換為您的 AdMob 正式 ID**：
   - `android/app/src/main/AndroidManifest.xml`：更新 `com.google.android.gms.ads.APPLICATION_ID`
   - `capacitor.config.json`：更新 `plugins.AdMob.appIdAndroid` 並將 `initializeForTesting` 設為 `false`
   - `web/app.js`：更新 `admobConfig` 中的 `appId`、`bannerAdUnitId`、`rewardedAdUnitId`，並將 `isTesting` 設為 `false`
   - 執行 `.\sync_assets.ps1` 將最新 `web/` 資源同步至 `android/app/src/main/assets/`。

2. **設定 Release 簽章金鑰 (`keystore.properties`)**：
   - 複製 `android/keystore.properties.example` 為 `android/keystore.properties`（此檔案已在 `.gitignore` 中排除，不會被提交）。
   - 填入您的 `.jks` 金鑰路徑與密碼，或改用環境變數 `KEYSTORE_FILE`、`KEYSTORE_PASSWORD`、`KEY_ALIAS`、`KEY_PASSWORD`。
