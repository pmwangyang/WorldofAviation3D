@echo off
REM ==================================================
REM 离线地图瓦片下载和配置脚本
REM ==================================================

echo.
echo ==================================================
echo 离线地图瓦片下载工具
echo ==================================================
echo.
echo 这将下载中国区域的 OpenStreetMap 瓦片
echo 缩放级别: 3-11
echo 预估大小: 200-500 MB
echo 预估时间: 10-30 分钟
echo.
echo ==================================================

set /p confirm="确认开始下载？(y/n): "

if /i not "%confirm%"=="y" (
    echo 已取消
    pause
    exit /b
)

echo.
echo 开始下载...
echo.

REM 创建目录
if not exist "offline-tiles" mkdir "offline-tiles"

REM 运行下载脚本
python scripts\download_tiles.py

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 下载过程中出现错误
    echo 请检查网络连接后重试
    echo.
    pause
    exit /b 1
)

echo.
echo ==================================================
echo 下载完成！
echo ==================================================
echo.
echo 下一步操作：
echo.
echo 1. 启动本地服务器：
echo    新开一个终端，运行：
echo    python scripts\offline_server.py
echo.
echo 2. 更新应用配置：
echo    编辑 src\config\offline.ts
echo    设置 imageryProvider: 'LOCAL'
echo.
echo 3. 重启应用：
echo    npm run dev
echo.
echo ==================================================

set /p launch="是否现在启动本地服务器？(y/n): "

if /i "%launch%"=="y" (
    echo.
    echo 启动本地服务器...
    echo 访问地址: http://localhost:8080
    echo.
    python scripts\offline_server.py
) else (
    echo.
    echo 已取消启动服务器
    echo 你可以稍后手动运行：
    echo   python scripts\offline_server.py
)

pause
