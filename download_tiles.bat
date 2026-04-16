@echo off
REM 简化版瓦片下载脚本
REM 下载中国区域瓦片（缩放级别3-8）

echo ==================================================
echo 离线瓦片下载
echo ==================================================
echo.
echo 区域: 中国全境
echo 缩放级别: 3-8
echo.

REM 创建目录
if not exist "public\tiles" mkdir "public\tiles"

echo 开始下载瓦片...
echo.

REM 使用 curl 下载缩放级别3
echo 下载缩放级别 3...
python -c "
import os, math, requests, time
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

TILE_URL = 'https://tile.openstreetmap.org'
OUTPUT_DIR = Path('public/tiles')
MIN_ZOOM = 3
MAX_ZOOM = 8
MAX_WORKERS = 5

BOUNDS = {'min_lat': 18, 'max_lat': 54, 'min_lon': 73, 'max_lon': 135}

def lat_lon_to_tile(lat, lon, zoom):
    lat_rad = math.radians(lat)
    n = 2.0 ** zoom
    x = int((lon + 180.0) / 360.0 * n)
    y = int((1.0 - math.asinh(math.tan(lat_rad)) / math.pi * n / 2.0)
    return x, y

def get_tile_range(zoom):
    x_min, y_max = lat_lon_to_tile(BOUNDS['max_lat'], BOUNDS['min_lon'], zoom)
    x_max, y_min = lat_lon_to_tile(BOUNDS['min_lat'], BOUNDS['max_lon'], zoom)
    return x_min, x_max, y_min, y_max

def download_tile(zoom, x, y):
    url = f'{TILE_URL}/{zoom}/{x}/{y}.png'
    output_path = OUTPUT_DIR / str(zoom) / str(x) / f'{y}.png'
    if output_path.exists():
        return True
    try:
        output_path.parent.mkdir(parents=True, exist_ok=True)
        response = requests.get(url, timeout=15)
        if response.status_code == 200:
            with open(output_path, 'wb') as f:
                f.write(response.content)
            return True
    except:
        pass
    return False

total_tiles = 0
for zoom in range(MIN_ZOOM, MAX_ZOOM + 1):
    x_min, x_max, y_min, y_max = get_tile_range(zoom)
    count = (x_max - x_min + 1) * (y_max - y_min + 1)
    total_tiles += count
    print(f'缩放 {zoom}: {count} tiles')

print(f'总瓦片数: {total_tiles}')
print(f'预估大小: {total_tiles * 15 / 1024:.1f} MB')
print('开始下载...')

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

start = time.time()
downloaded = 0

for zoom in range(MIN_ZOOM, MAX_ZOOM + 1):
    x_min, x_max, y_min, y_max = get_tile_range(zoom)
    print(f'下载缩放 {zoom}/{MAX_ZOOM}...')
    
    tasks = [(zoom, x, y) for x in range(x_min, x_max + 1) for y in range(y_min, y_max + 1)]
    
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
        futures = [pool.submit(download_tile, z, x, y) for z, x, y in tasks]
        
        for future in as_completed(futures):
            if future.result():
                downloaded += 1
    
    print(f'  已下载 {downloaded}/{total_tiles}')

elapsed = time.time() - start

print(f'下载完成!')
print(f'总瓦片: {downloaded}/{total_tiles}')
print(f'耗时: {elapsed:.1f}秒')
"

echo.
echo ==================================================
echo 下载完成！
echo ==================================================
echo.
echo 下一步：启动本地服务器
echo   python scripts/local_server.py
echo.
echo 或运行一键启动：
echo   start_download.bat
echo.

pause
