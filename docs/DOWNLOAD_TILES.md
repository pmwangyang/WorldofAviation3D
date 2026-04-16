# 离线地图瓦片下载指南

## 📥 下载工具推荐

### 1. MOBAC (Mobile Atlas Creator) ⭐推荐

**下载地址**: https://mobac.sourceforge.io/

**优点**：
- 界面友好，操作简单
- 支持多个地图源
- 可自定义缩放级别和区域
- 完全免费开源

**使用步骤**：

1. **下载并安装 MOBAC**
   ```bash
   # Windows: 下载 mobac-2.0.0.zip 并解压
   # 解压到: C:\MOBAC
   ```

2. **运行 MOBAC**
   ```bash
   cd C:\MOBAC
   java -jar MOBAC.jar
   ```

3. **配置地图源**
   - 点击 "Zoom Levels" 设置缩放级别：3-15
   - 点击 "Map Source" 选择地图源：
     - OpenStreetMap
     - OpenStreetMap German
     - OpenStreetMap France

4. **选择区域**
   - 在地图上点击并拖动选择区域
   - 或使用 "Coordinates" 输入经纬度范围

5. **下载瓦片**
   - 点击 "Selection" 添加区域
   - 设置地图格式：PNG
   - 点击 "Create Atlas" 开始下载

### 2. SAS.Planet ⭐推荐（更快）

**下载地址**: https://satellogic.github.io/SAS-Planet-Site/

**优点**：
- 下载速度快
- 支持多种地图源
- 可导出为多种格式
- 支持离线缓存

**使用步骤**：

1. **下载并安装 SAS.Planet**
2. **选择区域**
   - 使用矩形选择工具选择中国区域
   - 经纬度范围建议：
     ```
     北纬: 18° - 54°
     东经: 73° - 135°
     ```
3. **选择缩放级别**: 3-12（高层级需要更多存储空间）
4. **开始下载**

### 3. 命令行工具

#### tile-downloader (Node.js)

```bash
# 安装
npm install -g tile-downloader

# 下载中国区域 OpenStreetMap
tile-downloader \
  --url "https://tile.openstreetmap.org/{z}/{x}/{y}.png" \
  --bounds 73, 18, 135, 54 \
  --zoom 3-12 \
  --output ./offline-tiles
```

## 📊 存储空间估算

| 缩放级别 | 覆盖区域 | 预估大小 |
|---------|---------|----------|
| 3-8 | 全球 | 50-100 MB |
| 3-10 | 中国 | 100-200 MB |
| 3-12 | 中国 | 500 MB - 1 GB |
| 3-15 | 中国 | 5-10 GB |
| 3-12 | 北京/上海 | 50-100 MB |

**建议**：先下载缩放级别 3-10，后续按需添加更高级别

## 🌏 推荐下载区域

### 中国全境
```
北纬: 18° - 54°
东经: 73° - 135°
缩放级别: 3-11
预估大小: 300-500 MB
```

### 亚洲东部（推荐）
```
北纬: 15° - 55°
东经: 70° - 150°
缩放级别: 3-12
预估大小: 800 MB - 1.5 GB
```

### 主要城市（北京、上海、广州等）
```
每个城市：
缩放级别: 10-15
覆盖半径: 50km
预估大小: 50-100 MB/城市
```

## 🛠 下载后处理

### 1. 整理瓦片目录结构

```bash
# 创建目录
mkdir offline-tiles

# OpenStreetMap 目录结构
offline-tiles/
└── osm/
    ├── 3/
    │   ├── 0/
    │   │   ├── 0.png
    │   │   └── 1.png
    │   └── 1/
    └── 4/
        └── ...
```

### 2. 使用 Python 启动本地服务器

```python
# offline_server.py
import http.server
import socketserver
import os

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'public, max-age=86400')
        super().end_headers()

os.chdir('offline-tiles')
Handler = MyHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server started at http://localhost:{PORT}")
    httpd.serve_forever()
```

```bash
# 启动服务器
python offline_server.py
```

### 3. Docker 部署

```bash
# Dockerfile
FROM nginx:alpine
COPY offline-tiles/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# 构建并运行
docker build -t offline-map .
docker run -d -p 8080:80 offline-map
```

## 📱 配置应用使用本地瓦片

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  // ... 其他配置
  
  // 使用本地瓦片服务器
  imageryProvider: 'LOCAL', // 新增
  
  // 本地瓦片服务器地址
  localTileServer: 'http://localhost:8080',
};
```

编辑 `src/components/globe/CesiumViewer.tsx`：

```typescript
const IMAGERY_SOURCES = {
  // ... 其他地图源
  
  LOCAL: {
    url: 'http://localhost:8080/osm/{z}/{x}/{y}.png',
    credit: 'Local OpenStreetMap Tiles',
  },
};
```

## 🔄 自动化下载脚本

### Windows 批处理脚本

```batch
@echo off
REM download_tiles.bat

echo Downloading OpenStreetMap tiles for China region...
echo Region: Lat 18-54, Lon 73-135
echo Zoom levels: 3-11

REM 使用 curl 下载示例
for /L %%z in (3,1,11) do (
    for /L %%x in (0,1,7) do (
        for /L %%y in (0,1,15) do (
            curl -o "tiles\%%z\%%x\%%y.png" ^
                "https://tile.openstreetmap.org/%%z/%%x/%%y.png"
        )
    )
)

echo Download complete!
pause
```

### Python 下载脚本

```python
# download_tiles.py
import os
import requests
from multiprocessing import Pool

def download_tile(args):
    z, x, y = args
    url = f"https://tile.openstreetmap.org/{z}/{x}/{y}.png"
    path = f"tiles/{z}/{x}/{y}.png"
    
    os.makedirs(os.path.dirname(path), exist_ok=True)
    
    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            with open(path, 'wb') as f:
                f.write(response.content)
            print(f"Downloaded: {z}/{x}/{y}")
    except Exception as e:
        print(f"Error: {e}")

# 中国区域缩放级别 3-11
tasks = []
for z in range(3, 12):
    # 计算瓦片范围
    x_min = int((73 + 180) / 360 * 2**z)
    x_max = int((135 + 180) / 360 * 2**z)
    y_min = int((54 + 90) / 180 * 2**z)
    y_max = int((18 + 90) / 180 * 2**z)
    
    for x in range(x_min, x_max + 1):
        for y in range(y_min, y_max + 1):
            tasks.append((z, x, y))

print(f"Total tiles to download: {len(tasks)}")

# 并行下载
with Pool(10) as pool:
    pool.map(download_tile, tasks)

print("Download complete!")
```

## ⚙️ 最佳实践

### 1. 分批下载
```bash
# 先下载低级别
python download_tiles.py --zoom 3-8

# 确认空间足够后下载高级别
python download_tiles.py --zoom 9-11
```

### 2. 增量更新
```bash
# 只下载新瓦片
python download_tiles.py --update --zoom 3-11
```

### 3. 压缩存储
```bash
# 压缩瓦片
tar -czvf tiles.tar.gz tiles/

# 解压使用
tar -xzvf tiles.tar.gz
```

## 🐛 常见问题

### Q1: 下载失败或超时
**解决**：
- 使用代理服务器
- 降低并发数
- 重试失败的任务

### Q2: 瓦片显示不完整
**解决**：
- 检查下载完整性
- 重新下载缺失瓦片
- 验证瓦片文件大小

### Q3: 存储空间不足
**解决**：
- 只下载必要的缩放级别
- 删除不再需要的区域
- 使用更高压缩率的图片格式

### Q4: 访问速度慢
**解决**：
- 使用本地 SSD 存储
- 配置 CDN 加速
- 优化服务器性能

## 📞 资源链接

- **MOBAC**: https://mobac.sourceforge.io/
- **SAS.Planet**: https://github.com/sasgis/sas.planet
- **OpenStreetMap**: https://www.openstreetmap.org
- **OSM Tiles**: https://wiki.openstreetmap.org/wiki/Tiles

---

**提示**：首次下载建议从缩放级别 3-8 开始，确认效果后再下载更高级别

**下一步**：下载完成后，运行 `python offline_server.py` 启动本地服务器
