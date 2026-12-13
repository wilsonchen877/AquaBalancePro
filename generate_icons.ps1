Add-Type -AssemblyName System.Drawing

$srcIcon = Join-Path $PSScriptRoot "web\icon-512.png"
$resDir = Join-Path $PSScriptRoot "android\app\src\main\res"

$densities = @{
    "mipmap-mdpi" = 48
    "mipmap-hdpi" = 72
    "mipmap-xhdpi" = 96
    "mipmap-xxhdpi" = 144
    "mipmap-xxxhdpi" = 192
}

$bmpSrc = [System.Drawing.Bitmap]::FromFile($srcIcon)

foreach ($entry in $densities.GetEnumerator()) {
    $targetDir = Join-Path $resDir $entry.Key
    if (-not (Test-Path $targetDir)) { New-Item -ItemType Directory -Path $targetDir -Force | Out-Null }
    $size = $entry.Value
    $targetBmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($targetBmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($bmpSrc, 0, 0, $size, $size)
    $g.Dispose()

    $targetPath = Join-Path $targetDir "ic_launcher.png"
    $targetBmp.Save($targetPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $targetBmp.Dispose()
    Write-Host "Generated $targetPath ($size x $size)"
}

$bmpSrc.Dispose()
