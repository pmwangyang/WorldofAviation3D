# Scripts 使用说明

本目录包含离线地图瓦片下载和管理脚本。

## 📥 下载脚本

### download_tiles.py

下载 OpenStreetMap 瓦片到本地

```bash
# 下载中国区域瓦片
python scripts/download_tiles.py
```

**功能**：
- 自动计算瓦片坐标范围
- 多线程并发下载
- 断点续传（跳过已下载瓦片）
- 进度显示

**配置参数**：
- `MIN_ZOOM`: 最小缩放级别（默认：3）
- `MAX_ZOOM`: 最大缩放级别（默认：11）
- `CHINA_BOUNDS`: 下载区域经纬度范围

### offline_server.py

启动本地瓦片服务器

```bash
# 启动服务器
python scripts/offline_server.py

# 服务器地址
# http://localhost:8080/{z}/{x}/{y}.png
```

**功能**：
- 本地瓦片服务
- 自动设置缓存头
- 支持 CORS
- 跨平台兼容

## 🚀 快速开始

### 完整流程

```bash
# 1. 下载瓦片（需要网络）
python scripts/download_tiles.py

# 2. 新开终端，启动服务器
python scripts/offline_server.py

# 3. 重启应用
npm run dev
```

### 自定义下载区域

编辑 `download_tiles.py`：

```python
# 修改下载区域
CHINA_BOUNDS = {
    'min_lat': 18,  # 北纬 18°
    'max_lat': 54,  # 北纬 54°
    'min_lon': 73,  # 东经 73°
    'max_lon': 135, # 东经 135°
}

# 修改缩放级别
MIN_ZOOM = 3   # 低缩放（全球）
MAX_ZOOM = 15  # 高缩放（细节）
```

## 📊 下载统计

典型中国区域各级别瓦片数：

| 缩放级别 | 瓦片数 | 预估大小 |
|---------|--------|---------|
| 3-8 | ~1,000 | 20 MB |
| 3-10 | ~10,000 | 200 MB |
| 3-12 | ~100,000 | 2 GB |
| 3-15 | ~1,000,000 | 20 GB |

## ⚙️ 高级配置

### 多线程下载

```python
# 修改并发数
MAX_WORKERS = 20  # 增加下载速度
```

### 代理设置

```python
proxies = {
    'http': 'http://proxy.example.com:8080',
    'https': 'http://proxy.example.com:8080',
}

response = requests.get(url, proxies=proxies)
```

### 定期更新

添加定时任务：

```bash
# Windows 任务计划
schtasks /create /sc weekly /tn "Update OSM Tiles" /tr "python scripts/download_tiles.py"

# Linux Crontab
0 2 * * 0 python /path/to/download_tiles.py
```

## 🐛 故障排除

### 下载失败

检查网络连接和服务器状态：
```bash
# 测试瓦片服务器
curl -I https://tile.openstreetmap.org/3/0/0.png
```

### 服务器无法启动

检查端口占用：
```bash
# Windows
netstat -ano | findstr :8080

# Linux/Mac
lsof -i :8080
```

### 瓦片显示空白

检查瓦片文件：
```bash
# 检查文件是否存在
ls offline-tiles/3/0/0.png

# 检查文件大小
ls -lh offline-tiles/3/0/0.png
```

## 📝 目录结构

```
scripts/
├── download_tiles.py    # 下载脚本
├── offline_server.py     # 服务器脚本
└── README.md           # 本说明文件
```

## 🔗 相关链接

- [OpenStreetMap Wiki](https://wiki.openstreetmap.org/wiki/Tiles)
- [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/)
- [MOBAC](https://mobac.sourceforge.io/)
- [SAS.Planet](https://github.com/sasgis/sas.planet)

---

**提示**：首次使用建议从缩放级别 3-10 开始，确认效果后再下载更高级别。
