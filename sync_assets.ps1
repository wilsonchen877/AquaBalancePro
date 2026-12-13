$rootDir = $PSScriptRoot
$webDir = Join-Path $rootDir "web"
$assetsDir = Join-Path $rootDir "android\app\src\main\assets"

if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
}

# 1. Sync all current web files to android assets (excluding .apk / .aab packages)
Copy-Item "$webDir\*" $assetsDir -Exclude "*.apk","*.aab" -Recurse -Force
Get-ChildItem -Path $assetsDir -Filter "*.apk" -Recurse -ErrorAction SilentlyContinue | Remove-Item -Force

# 2. Add offline reference guides & calibration standards
$guidesDir = Join-Path $assetsDir "guides"
if (-not (Test-Path $guidesDir)) { New-Item -ItemType Directory -Path $guidesDir -Force | Out-Null }

$guideContent = @"
# AquaBalance Pro Offline Water Chemistry Reference & Calibration Standards

## Standard Target Ranges
- pH: 7.2 - 7.8 (Ideal: 7.4 - 7.6)
- Total Alkalinity (TA): 80 - 120 ppm
- Free Chlorine (FC): 2.0 - 4.0 ppm (or Bromine: 3.0 - 5.0 ppm)
- Calcium Hardness (CH): 150 - 250 ppm (Spa/Fiberglass), 200 - 400 ppm (Plaster)
- Cyanuric Acid (CYA): 30 - 50 ppm (Outdoor), 0 ppm (Indoor)

## Langelier Saturation Index (LSI) Formula
LSI = pH + TF + CF + AF - 12.1
- LSI < -0.3: Corrosive water (attacks equipment and plaster)
- LSI -0.3 to +0.3: Balanced, ideal saturation
- LSI > +0.3: Scaling water (calcium deposits and cloudiness)

## Chemical Dosing Normalization Rates
- Sodium Bicarbonate (Baking Soda): +10 ppm TA per 1000 gal -> 151 g (5.3 oz)
- Sodium Bisulfate (Dry Acid): -0.2 pH per 1000 gal -> 85 g (3.0 oz)
- Muriatic Acid (31.45% HCl): -0.2 pH per 1000 gal -> 62 ml (2.1 fl oz)
- Calcium Chloride (77%): +10 ppm CH per 1000 gal -> 128 g (4.5 oz)
- Dichlor (56%): +1 ppm FC per 1000 gal -> 7 g (0.24 oz)
- Liquid Bleach (10%): +1 ppm FC per 1000 gal -> 38 ml (1.3 fl oz)
"@

[System.IO.File]::WriteAllText((Join-Path $guidesDir "water_chemistry_guide.md"), $guideContent, [System.Text.Encoding]::UTF8)

Write-Host "Assets synced successfully to $assetsDir"
$totalBytes = (Get-ChildItem $assetsDir -Recurse | Measure-Object -Property Length -Sum).Sum
$totalMB = [math]::Round($totalBytes / 1MB, 2)
Write-Host "Total assets uncompressed size: $totalMB MB ($totalBytes bytes)"
