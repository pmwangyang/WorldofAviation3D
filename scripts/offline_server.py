#!/usr/bin/env python3
"""
本地瓦片服务器
用于提供离线瓦片服务
"""

import os
import http.server
import socketserver
from pathlib import Path

# 配置
PORT = 8080
TILE_DIR = Path("offline-tiles")

class TileHandler(http.server.SimpleHTTPRequestHandler):
    """自定义请求处理器"""
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(TILE_DIR), **kwargs)
    
    def end_headers(self):
        # 添加缓存头
        self.send_header('Cache-Control', 'public, max-age=31536000')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()
    
    def do_GET(self):
        # 处理瓦片请求
        if '/osm/' in self.path:
            # 瓦片请求
            self.path = self.path.replace('/osm/', '/')
        
        super().do_GET()

def main():
    """启动服务器"""
    if not TILE_DIR.exists():
        print(f"错误: 瓦片目录不存在: {TILE_DIR}")
        print("请先运行 download_tiles.py 下载瓦片")
        return
    
    print("=" * 60)
    print("本地瓦片服务器")
    print("=" * 60)
    print(f"\n瓦片目录: {TILE_DIR.absolute()}")
    print(f"访问地址: http://localhost:{PORT}")
    print(f"完整URL: http://localhost:{PORT}/{{z}}/{{x}}/{{y}}.png")
    print("\n按 Ctrl+C 停止服务器")
    print("=" * 60)
    
    # 启动服务器
    with socketserver.TCPServer(("", PORT), TileHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n服务器已停止")

if __name__ == "__main__":
    main()
