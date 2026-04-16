#!/usr/bin/env python3
"""
离线地图瓦片下载脚本
用于下载 OpenStreetMap 瓦片到本地
"""

import os
import time
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

# 配置参数
TILE_SERVER = "https://tile.openstreetmap.org"
OUTPUT_DIR = Path("offline-tiles")

# 中国区域经纬度范围
CHINA_BOUNDS = {
    'min_lat': 18,
    'max_lat': 54,
    'min_lon': 73,
    'max_lon': 135,
}

# 缩放级别范围（建议 3-11）
MIN_ZOOM = 3
MAX_ZOOM = 11

# 并发下载数
MAX_WORKERS = 10

def lat_lon_to_tile(lat, lon, zoom):
    """将经纬度转换为瓦片坐标"""
    import math
    
    lat_rad = math.radians(lat)
    n = 2.0 ** zoom
    x = int((lon + 180.0) / 360.0 * n)
    y = int((1.0 - math.asinh(math.tan(lat_rad)) / math.pi * n / 2.0)
    return x, y

def get_tile_bounds(zoom):
    """获取指定缩放级别的瓦片范围"""
    x_min, y_max = lat_lon_to_tile(CHINA_BOUNDS['max_lat'], CHINA_BOUNDS['min_lon'], zoom)
    x_max, y_min = lat_lon_to_tile(CHINA_BOUNDS['min_lat'], CHINA_BOUNDS['max_lon'], zoom)
    return x_min, x_max, y_min, y_max

def download_tile(zoom, x, y):
    """下载单个瓦片"""
    url = f"{TILE_SERVER}/{zoom}/{x}/{y}.png"
    output_path = OUTPUT_DIR / str(zoom) / str(x) / f"{y}.png"
    
    # 如果已存在则跳过
    if output_path.exists():
        return True
    
    try:
        # 创建目录
        output_path.parent.mkdir(parents=True, exist_ok=True)
        
        # 下载瓦片
        response = requests.get(url, timeout=10)
        
        if response.status_code == 200:
            with open(output_path, 'wb') as f:
                f.write(response.content)
            return True
        else:
            print(f"Failed to download {zoom}/{x}/{y}: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"Error downloading {zoom}/{x}/{y}: {e}")
        return False

def download_tiles_for_zoom(zoom):
    """下载指定缩放级别的所有瓦片"""
    x_min, x_max, y_min, y_max = get_tile_bounds(zoom)
    
    print(f"\nZoom {zoom}: tiles {x_min}-{x_max}, {y_min}-{y_max}")
    
    tasks = []
    for x in range(x_min, x_max + 1):
        for y in range(y_min, y_max + 1):
            tasks.append((zoom, x, y))
    
    print(f"Total tiles: {len(tasks)}")
    
    success_count = 0
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = [executor.submit(download_tile, z, x, y) for z, x, y in tasks]
        
        for future in as_completed(futures):
            if future.result():
                success_count += 1
    
    print(f"Downloaded {success_count}/{len(tasks)} tiles for zoom {zoom}")
    return success_count

def calculate_storage(size_km):
    """估算存储空间"""
    # 每个瓦片约 15-20 KB
    return size_km * 20 / 1024  # MB

def main():
    """主函数"""
    print("=" * 60)
    print("离线地图瓦片下载工具")
    print("=" * 60)
    print(f"\n区域: 中国全境")
    print(f"缩放级别: {MIN_ZOOM} - {MAX_ZOOM}")
    print(f"输出目录: {OUTPUT_DIR}")
    
    # 估算存储空间
    total_tiles = 0
    for zoom in range(MIN_ZOOM, MAX_ZOOM + 1):
        x_min, x_max, y_min, y_max = get_tile_bounds(zoom)
        tiles_count = (x_max - x_min + 1) * (y_max - y_min + 1)
        total_tiles += tiles_count
        print(f"Zoom {zoom}: {tiles_count} tiles")
    
    storage_mb = calculate_storage(total_tiles)
    print(f"\n预估存储空间: {storage_mb:.1f} MB")
    print("=" * 60)
    
    # 确认开始下载
    response = input("\n是否开始下载？(y/n): ")
    if response.lower() != 'y':
        print("已取消")
        return
    
    # 开始下载
    OUTPUT_DIR.mkdir(exist_ok=True)
    
    start_time = time.time()
    total_downloaded = 0
    
    for zoom in range(MIN_ZOOM, MAX_ZOOM + 1):
        print(f"\n正在下载缩放级别 {zoom}/{MAX_ZOOM}...")
        downloaded = download_tiles_for_zoom(zoom)
        total_downloaded += downloaded
        
        # 礼貌性延迟，避免对服务器造成压力
        time.sleep(1)
    
    elapsed = time.time() - start_time
    
    # 统计信息
    print("\n" + "=" * 60)
    print("下载完成!")
    print(f"总瓦片数: {total_downloaded}")
    print(f"总耗时: {elapsed:.1f} 秒")
    print(f"平均速度: {total_downloaded / elapsed:.1f} tiles/sec")
    print(f"输出目录: {OUTPUT_DIR.absolute()}")
    print("=" * 60)

if __name__ == "__main__":
    main()
