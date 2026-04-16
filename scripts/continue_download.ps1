# Continue downloading remaining tiles with rate limiting
param(
    [int]$MinZoom = 7,
    [int]$MaxZoom = 8,
    [string]$OutputDir = "public\tiles",
    [int]$DelayMs = 100
)

$ErrorActionPreference = "Continue"
$TileServer = "https://tile.openstreetmap.org"
$TotalDownloaded = 0
$TotalFailed = 0
$TotalSkipped = 0

function Get-TileBounds {
    param([int]$Zoom)
    $n = [Math]::Pow(2, $Zoom)
    return @{
        XMin = 0
        XMax = [int]$n - 1
        YMin = 0
        YMax = [int]$n - 1
    }
}

function Download-Tile {
    param(
        [int]$Zoom,
        [int]$X,
        [int]$Y,
        [string]$OutputPath
    )

    $url = "$TileServer/$Zoom/$X/$Y.png"
    $dir = Split-Path $OutputPath -Parent

    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }

    if (Test-Path $OutputPath) {
        return "skipped"
    }

    try {
        $response = Invoke-WebRequest -Uri $url -TimeoutSec 15 -UseBasicParsing
        if ($response.StatusCode -eq 200) {
            [System.IO.File]::WriteAllBytes($OutputPath, $response.Content)
            return "success"
        }
    } catch {
    }
    return "failed"
}

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "  Continue Tile Download (with rate limit)" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Zoom Levels: $MinZoom - $MaxZoom"
Write-Host "Delay between requests: ${DelayMs}ms"
Write-Host "Output: $OutputDir"
Write-Host ""

$totalTiles = 0
$existingTiles = 0
for ($z = $MinZoom; $z -le $MaxZoom; $z++) {
    $bounds = Get-TileBounds -Zoom $z
    $count = ($bounds.XMax - $bounds.XMin + 1) * ($bounds.YMax - $bounds.YMin + 1)

    $existingCount = 0
    $zoomDir = "$OutputDir\$z"
    if (Test-Path $zoomDir) {
        $existingCount = (Get-ChildItem $zoomDir -Recurse -File -ErrorAction SilentlyContinue).Count
    }

    $totalTiles += $count
    $existingTiles += $existingCount
    Write-Host "Zoom $z`: $count tiles ($existingCount already exist)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "Remaining: $($totalTiles - $existingTiles) tiles to download" -ForegroundColor Yellow
Write-Host ""

$startTime = Get-Date
for ($zoom = $MinZoom; $zoom -le $MaxZoom; $zoom++) {
    $bounds = Get-TileBounds -Zoom $zoom
    $zoomDir = "$OutputDir\$zoom"
    $zoomTotal = ($bounds.XMax - $bounds.XMin + 1) * ($bounds.YMax - $bounds.YMin + 1)

    Write-Host "Downloading Zoom $zoom..." -ForegroundColor Green

    $count = 0
    $zoomDownloaded = 0
    $zoomSkipped = 0
    $zoomFailed = 0

    for ($x = $bounds.XMin; $x -le $bounds.XMax; $x++) {
        for ($y = $bounds.YMin; $y -le $bounds.YMax; $y++) {
            $outputPath = "$zoomDir\$x\$y.png"
            $count++

            $result = Download-Tile -Zoom $zoom -X $x -Y $y -OutputPath $outputPath

            if ($result -eq "success") {
                $script:TotalDownloaded++
                $zoomDownloaded++
            } elseif ($result -eq "skipped") {
                $script:TotalSkipped++
                $zoomSkipped++
            } else {
                $script:TotalFailed++
                $zoomFailed++
            }

            if ($count % 100 -eq 0) {
                Write-Host "  Progress: $count / $zoomTotal (ok:$zoomDownloaded skip:$zoomSkipped fail:$zoomFailed)" -ForegroundColor Cyan
            }

            Start-Sleep -Milliseconds $DelayMs
        }
    }

    Write-Host "  Zoom $zoom complete: $zoomDownloaded downloaded, $zoomSkipped skipped, $zoomFailed failed" -ForegroundColor Green
}

$elapsed = (Get-Date) - $startTime
Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Download Complete!" -ForegroundColor Green
Write-Host "Downloaded: $TotalDownloaded, Skipped: $TotalSkipped, Failed: $TotalFailed" -ForegroundColor White
Write-Host "Time: $($elapsed.Minutes)m $($elapsed.Seconds)s" -ForegroundColor Gray
Write-Host "===============================================" -ForegroundColor Cyan