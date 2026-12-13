$ErrorActionPreference = "Stop"

$rootDir = $PSScriptRoot
$androidDir = Join-Path $rootDir "android"

# Resolve Android SDK path from environment or standard local AppData location
$androidSdk = $env:ANDROID_HOME
if ([string]::IsNullOrWhiteSpace($androidSdk)) { $androidSdk = $env:ANDROID_SDK_ROOT }
if ([string]::IsNullOrWhiteSpace($androidSdk) -and $env:LOCALAPPDATA) {
    $androidSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
}
if ([string]::IsNullOrWhiteSpace($androidSdk) -or -not (Test-Path $androidSdk)) {
    throw "Android SDK not found. Please set ANDROID_HOME or ANDROID_SDK_ROOT."
}

# Resolve Java / JBR path from JAVA_HOME, Android Studio JBR, or PATH
$jbr = $env:JAVA_HOME
if ([string]::IsNullOrWhiteSpace($jbr) -or -not (Test-Path (Join-Path $jbr "bin\java.exe"))) {
    $studioJbr = "C:\Program Files\Android\Android Studio\jbr"
    if (Test-Path (Join-Path $studioJbr "bin\java.exe")) {
        $jbr = $studioJbr
    }
}

$java = if ($jbr -and (Test-Path (Join-Path $jbr "bin\java.exe"))) {
    $env:JAVA_HOME = $jbr
    $env:PATH = "$jbr\bin;" + $env:PATH
    Join-Path $jbr "bin\java.exe"
} else {
    "java"
}

$env:ANDROID_HOME = $androidSdk
$env:ANDROID_SDK_ROOT = $androidSdk

# Load release signing configuration from android/keystore.properties or environment variables
$keystorePropsPath = Join-Path $androidDir "keystore.properties"
$props = @{}
if (Test-Path $keystorePropsPath) {
    Get-Content $keystorePropsPath | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
            $kv = $line.Split("=", 2)
            $props[$kv[0].Trim()] = $kv[1].Trim()
        }
    }
}

$storeFile = if ($props.ContainsKey("storeFile")) { $props["storeFile"] } else { $env:KEYSTORE_FILE }
$keystorePass = if ($props.ContainsKey("storePassword")) { $props["storePassword"] } else { $env:KEYSTORE_PASSWORD }
$keyAlias = if ($props.ContainsKey("keyAlias")) { $props["keyAlias"] } else { $env:KEY_ALIAS }
$keyPass = if ($props.ContainsKey("keyPassword")) { $props["keyPassword"] } else { $env:KEY_PASSWORD }

if ([string]::IsNullOrWhiteSpace($storeFile) -or [string]::IsNullOrWhiteSpace($keystorePass) -or
    [string]::IsNullOrWhiteSpace($keyAlias) -or [string]::IsNullOrWhiteSpace($keyPass)) {
    throw "Missing release signing credentials. Copy android/keystore.properties.example to android/keystore.properties or set KEYSTORE_FILE, KEYSTORE_PASSWORD, KEY_ALIAS, and KEY_PASSWORD."
}

$keystore = if ([System.IO.Path]::IsPathRooted($storeFile)) {
    $storeFile
} else {
    Join-Path (Join-Path $androidDir "app") $storeFile
}
if (-not (Test-Path $keystore)) {
    throw "Keystore file not found at $keystore"
}

$wrapperJar = Join-Path $androidDir "gradle\wrapper\gradle-wrapper.jar"
$outputDir = Join-Path $rootDir "release_output"
if (-not (Test-Path $outputDir)) { New-Item -ItemType Directory -Path $outputDir -Force | Out-Null }

Write-Host "===> Step 1: Syncing web assets & generating launcher icons..."
& powershell -ExecutionPolicy Bypass -File (Join-Path $rootDir "sync_assets.ps1")
& powershell -ExecutionPolicy Bypass -File (Join-Path $rootDir "generate_icons.ps1")

Write-Host "===> Step 2: Running Android Gradle release build..."
Push-Location $androidDir
try {
    & $java "-Dorg.gradle.appname=gradlew" -classpath $wrapperJar org.gradle.wrapper.GradleWrapperMain assembleRelease bundleRelease --no-daemon
    if ($LASTEXITCODE -ne 0) {
        throw "Gradle build failed with exit code $LASTEXITCODE"
    }
} finally {
    Pop-Location
}

$gradleApk = Join-Path $androidDir "app\build\outputs\apk\release\app-release.apk"
$gradleAab = Join-Path $androidDir "app\build\outputs\bundle\release\app-release.aab"
$finalApk = Join-Path $outputDir "app-release.apk"
$finalAab = Join-Path $outputDir "app-release.aab"

Copy-Item $gradleApk $finalApk -Force
Copy-Item $gradleAab $finalAab -Force

$apkSize = (Get-Item $finalApk).Length
$aabSize = (Get-Item $finalAab).Length

Write-Host "`n========================================================"
Write-Host "ALL BUILDS COMPLETED SUCCESSFULLY!"
Write-Host "Release APK: $finalApk ($([math]::Round($apkSize / 1MB, 2)) MB / $apkSize bytes)"
Write-Host "Release AAB: $finalAab ($([math]::Round($aabSize / 1MB, 2)) MB / $aabSize bytes)"
Write-Host "========================================================"
