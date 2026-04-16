@echo off
REM 本地瓦片服务器启动脚本

echo ==================================================
echo 本地瓦片服务器
echo ==================================================
echo.
echo 启动服务器...
echo 访问地址: http://localhost:8080
echo.
echo 按 Ctrl+C 停止服务器
echo ==================================================
echo.

python scripts\offline_server.py
