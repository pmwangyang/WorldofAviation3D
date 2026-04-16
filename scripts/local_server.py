#!/usr/bin/env python3
"""
本地瓦片服务器
"""

import os
import http.server
import socketserver
from pathlib import Path

PORT = 8080
TILE_DIR = Path("public/tiles")

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(TILE_DIR), **kwargs)
    
    def end_headers(self):
        self.send_header('Cache-Control', 'public, max-age=31536000')
        super().end_headers()

def main():
    if not TILE_DIR.exists():
        print(f"错误: 瓦片目录不存在: {TILE_DIR}")
        print("请先运行: python scripts/simple_download.py")
        return
    
    print("=" * 60)
    print("本地瓦片服务器")
    print("=" * 60)
    print(f"瓦片目录: {TILE_DIR.absolute()}")
    print(f"访问地址: http://localhost:{PORT}")
    print(f"瓦片URL: http://localhost:{PORT}/{{z}}/{{x}}/{{y}}.png")
    print("\n按 Ctrl+C 停止服务器")
    print("=" * 60)
    
    with socketserver.TCPServer(("", PORT), Handler as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n服务器已停止")

if __name__ == "__main__":
    main()
