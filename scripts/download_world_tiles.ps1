# Offline Map Tile Download Script
# Downloads OpenStreetMap tiles for offline use
# Usage: .\download_world_tiles.ps1 [-AutoConfirm]

param(
    [int]$MinZoom = 1,
    [int]$MaxZoom = 8,
    [string]$OutputDir = "public\tiles",
    [switch]$AutoConfirm
)

$ErrorActionPreference = "Continue"
$TileServer = "https://tile.openstreetmap.org"
$TotalDownloaded = 0
$TotalFailed = 0

function Get-TileBounds {
    param([int]$Zoom)

    # World bounds
    $n = [Math]::Pow(2, $Zoom)
    return @{
        XMin = 0
        XMax = [int]$n - 1
        YMin = 0
        YMax = [int]$n - 1
    }
}

function Get-TileCount {
    param([int]$Zoom)
    $n = [Math]::Pow(2, $Zoom)
    return [int]$n * [int]$n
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
        return $true
    }

    try {
        $response = Invoke-WebRequest -Uri $url -TimeoutSec 10 -UseBasicParsing
        if ($response.StatusCode -eq 200) {
            [System.IO.File]::WriteAllBytes($OutputPath, $response.Content)
            return $true
        }
    } catch {
        Write-Host "Error downloading $Zoom/$X/$Y : $_" -ForegroundColor Yellow
    }
    return $false
}

# Calculate total tiles
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "  Offline Map Tile Download Tool" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Target: World (Global Coverage)" -ForegroundColor White
Write-Host "Zoom Levels: $MinZoom - $MaxZoom" -ForegroundColor White
Write-Host "Output: $OutputDir" -ForegroundColor White
Write-Host ""

$totalTiles = 0
for ($z = $MinZoom; $z -le $MaxZoom; $z++) {
    $count = Get-TileCount -Zoom $z
    $totalTiles += $count
    Write-Host "Zoom $z`: $count tiles" -ForegroundColor Gray
}

$estimatedMB = [Math]::Ceiling($totalTiles * 15 / 1024)
Write-Host ""
Write-Host "Total: $totalTiles tiles (est. $estimatedMB MB)" -ForegroundColor Yellow
Write-Host ""

# Confirm download
if (-not $AutoConfirm) {
    $confirm = Read-Host "Start download? (y/n)"
}
if ($AutoConfirm -or $confirm -eq "y") {
    Write-Host "Starting download..." -ForegroundColor Green
} else {
    Write-Host "Cancelled." -ForegroundColor Red
    exit
}

# Download tiles
$startTime = Get-Date
for ($zoom = $MinZoom; $zoom -le $MaxZoom; $zoom++) {
    $bounds = Get-TileBounds -Zoom $zoom
    $zoomDir = "$OutputDir\$zoom"

    Write-Host ""
    Write-Host "Downloading Zoom $zoom..." -ForegroundColor Green

    $count = 0
    $zoomTotal = ($bounds.XMax - $bounds.XMin + 1) * ($bounds.YMax - $bounds.YMin + 1)

    for ($x = $bounds.XMin; $x -le $bounds.XMax; $x++) {
        for ($y = $bounds.YMin; $y -le $bounds.YMax; $y++) {
            $outputPath = "$zoomDir\$x\$y.png"
            $count++

            if ((Download-Tile -Zoom $zoom -X $x -Y $y -OutputPath $outputPath)) {
                $script:TotalDownloaded++
            } else {
                $script:TotalFailed++
            }

            if ($count % 100 -eq 0) {
                Write-Host "  Progress: $count / $zoomTotal tiles" -ForegroundColor Cyan
            }
        }
    }

    Write-Host "  Zoom $zoom complete: $count tiles" -ForegroundColor Green
}

$elapsed = (Get-Date) - $startTime
Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Download Complete!" -ForegroundColor Green
Write-Host "Total: $TotalDownloaded downloaded, $TotalFailed failed" -ForegroundColor White
Write-Host "Time: $($elapsed.Minutes)m $($elapsed.Seconds)s" -ForegroundColor Gray
Write-Host "Output: $OutputDir" -ForegroundColor White
Write-Host "===============================================" -ForegroundColor Cyan