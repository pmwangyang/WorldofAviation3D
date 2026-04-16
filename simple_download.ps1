# 瓦片下载脚本
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "离线瓦片下载" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

$tilesDir = "public\tiles"
if (-not (Test-Path $tilesDir)) {
    New-Item -ItemType Directory -Path $tilesDir -Force | Out-Null
}

$zoomLevels = @(3, 4, 5)

Write-Host "下载缩放级别: $($zoomLevels -join ', ')" -ForegroundColor Yellow
Write-Host ""

$totalTiles = 0
foreach ($zoom in $zoomLevels) {
    $xMin = [Math]::Floor((73 + 180) / 360 * [Math]::Pow(2, $zoom))
    $xMax = [Math]::Ceiling((135 + 180) / 360 * [Math]::Pow(2, $zoom))
    $yMin = [Math]::Floor((1 - [Math]::Asinh([Math]::Tan([Math]::PI * 0.7)) / [Math]::PI * [Math]::Pow(2, $zoom) / 2))
    $yMax = [Math]::Ceiling((1 - [Math]::Asinh([Math]::Tan([Math]::PI * 0.3)) / [Math]::PI * [Math]::Pow(2, $zoom) / 2))
    
    $count = ($xMax - $xMin + 1) * ($yMax - $yMin + 1)
    $totalTiles += $count
    
    Write-Host "缩放级别 $zoom`: 约 $count 个瓦片" -ForegroundColor Green
}

Write-Host ""
Write-Host "总瓦片数: $totalTiles" -ForegroundColor Cyan
Write-Host "预估大小: $([Math]::Round($totalTiles * 15 / 1024)) MB" -ForegroundColor Cyan
Write-Host ""
Write-Host "开始下载..." -ForegroundColor Yellow

$downloaded = 0
$failed = 0

foreach ($zoom in $zoomLevels) {
    Write-Host "`n下载缩放 $zoom..." -ForegroundColor Yellow
    
    $xMin = [Math]::Floor((73 + 180) / 360 * [Math]::Pow(2, $zoom))
    $xMax = [Math]::Ceiling((135 + 180) / 360 * [Math]::Pow(2, $zoom))
    $yMin = [Math]::Floor((1 - [Math]::Asinh([Math]::Tan([Math]::PI * 0.7)) / [Math]::PI * [Math]::Pow(2, $zoom) / 2))
    $yMax = [Math]::Ceiling((1 - [Math]::Asinh([Math]::Tan([Math]::PI * 0.3)) / [Math]::PI * [Math]::Pow(2, $zoom) / 2))
    
    $zDir = "$tilesDir\$zoom"
    if (-not (Test-Path $zDir)) {
        New-Item -ItemType Directory -Path $zDir -Force | Out-Null
    }
    
    for ($x = $xMin; $x -le $xMax; $x++) {
        $xDir = "$zDir\$x"
        if (-not (Test-Path $xDir)) {
            New-Item -ItemType Directory -Path $xDir -Force | Out-Null
        }
        
        for ($y = $yMin; $y -le $yMax; $y++) {
            $file = "$xDir\$y.png"
            
            if (Test-Path $file) {
                $downloaded++
                continue
            }
            
            $url = "https://tile.openstreetmap.org/$zoom/$x/$y.png"
            
            try {
                Invoke-WebRequest -Uri $url -OutFile $file -TimeoutSec 10 -ErrorAction Stop
                $downloaded++
            } catch {
                $failed++
            }
            
            if (($downloaded + $failed) % 10 -eq 0) {
                Write-Host "  已下载 $downloaded, 失败 $failed" -ForegroundColor Gray
            }
        }
    }
    
    Write-Host "  缩放 $zoom 完成: $downloaded 已下载, $failed 失败" -ForegroundColor Green
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "下载完成!" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "总瓦片: $downloaded / $($downloaded + $failed)" -ForegroundColor White
Write-Host "失败: $failed" -ForegroundColor Red
Write-Host ""
Write-Host "下一步:" -ForegroundColor Yellow
Write-Host "1. 启动本地服务器: python scripts/local_server.py" -ForegroundColor White
Write-Host "2. 重启应用: npm run dev" -ForegroundColor White
Write-Host "3. 访问: http://localhost:3000" -ForegroundColor White
Write-Host ""

$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
