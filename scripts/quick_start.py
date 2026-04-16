#!/usr/bin/env python3
"""
一键下载和启动瓦片服务器
"""

import os
import sys
import subprocess

def run_command(cmd, description):
    print(f"\n{'=' * 60}")
    print(f"{description}")
    print(f"{'=' * 60}")
    result = subprocess.run(cmd, shell=True)
    return result.returncode == 0

def main():
    print("=" * 60)
    print("离线瓦片一键部署")
    print("=" * 60)
    
    # 下载瓦片
    print("\n步骤1: 下载瓦片...")
    success = run_command(
        "python scripts/simple_download.py",
        "下载中国区域瓦片(缩放3-8)"
    )
    
    if not success:
        print("\n下载失败，请检查网络连接")
        input("\n按任意键退出...")
        return
    
    # 启动服务器
    print("\n步骤2: 启动本地服务器...")
    print("=" * 60)
    print("瓦片服务器")
    print("=" * 60)
    print("瓦片目录: public/tiles")
    print("访问地址: http://localhost:8080")
    print("\n启动服务器...")
    
    os.system("python scripts/local_server.py")

if __name__ == "__main__":
    main()
