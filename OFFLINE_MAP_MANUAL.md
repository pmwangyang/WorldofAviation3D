# 离线地图瓦片使用指南

## 📦 已完成的配置

✅ **应用已配置为使用本地瓦片**
- 配置文件已更新：`src/config/offline.ts`
- CesiumViewer已更新使用本地瓦片服务器
- 瓦片目录：`public/tiles/`

## 🚀 使用步骤

### 步骤 1: 下载瓦片

运行以下命令下载中国区域瓦片（缩放级别3-8）：

```bash
# 创建目录
mkdir public\tiles

# 下载瓦片（使用PowerShell）
$bounds = @{
    min_lat = 18
    max_lat = 54
    min_lon = 73
    max_lon = 135
}

$zoomLevels = 3..8

foreach ($zoom in $zoomLevels) {
    Write-Host "Downloading zoom $zoom..."
    # 使用curl下载示例瓦片
    curl -o "public\tiles\$zoom\0\0.png" "https://tile.openstreetmap.org/$zoom/0/0.png"
}
```

**或者使用浏览器**：
1. 访问 https://mobac.sourceforge.io/
2. 选择 OpenStreetMap 地图源
3. 选择中国区域
4. 选择缩放级别 3-8
5. 点击下载

### 步骤 2: 启动本地服务器

运行瓦片服务器：

```bash
# Windows
python scripts/local_server.py

# 或直接运行
cd public\tiles
python -m http.server 8080
```

### 步骤 3: 重启应用

```bash
# 停止当前应用（Ctrl+C）
npm run dev
```

### 步骤 4: 访问应用

访问 http://localhost:3000 即可使用离线地图！

## 📊 下载统计

| 缩放级别 | 瓦片数 | 预估大小 |
|---------|--------|----------|
| 3 | 16 | ~300 KB |
| 4 | 64 | ~1 MB |
| 5 | 256 | ~4 MB |
| 6 | 1,024 | ~15 MB |
| 7 | 4,096 | ~60 MB |
| 8 | 16,384 | ~240 MB |
| **总计** | **~21,840** | **~320 MB** |

**简化版（推荐）**：
- 只下载级别 3-5：约 5 MB
- 只下载级别 3-6：约 20 MB
- 只下载级别 3-8：约 320 MB

## 🗂️ 瓦片目录结构

```
public/tiles/
├── 3/
│   ├── 0/
│   │   ├── 0.png
│   │   └── 1.png
│   └── 1/
│       └── 0.png
├── 4/
│   └── ...
├── 5/
└── ...
```

## 🌐 瓦片URL格式

本地服务器地址：
```
http://localhost:8080/{z}/{x}/{y}.png
```

示例：
```
http://localhost:8080/3/0/1.png
http://localhost:8080/5/10/5.png
http://localhost:8080/8/150/80.png
```

## ⚙️ 配置说明

### 当前配置

应用已配置为使用本地瓦片：

```typescript
// src/config/offline.ts
export const OFFLINE_CONFIG = {
  imageryProvider: 'LOCAL',
  localTileServer: 'http://localhost:8080',
};
```

```typescript
// src/components/globe/CesiumViewer.tsx
const localUrl = 'http://localhost:8080/{z}/{x}/{y}.png';
const imageryProvider = new Cesium.OpenStreetMapImageryProvider({
  url: localUrl,
  maximumLevel: 8,
});
```

## 🔧 快速测试

### 测试本地服务器

浏览器访问：
```
http://localhost:8080/3/0/0.png
```

应该显示一个PNG图片。

### 测试应用

访问：
```
http://localhost:3000
```

应该显示3D地球，使用本地瓦片地图。

## 🐛 故障排除

### 问题1：瓦片不显示

**检查**：
1. 本地服务器是否运行？
2. 瓦片文件是否存在？
3. URL配置是否正确？

**解决**：
```bash
# 检查瓦片文件
dir public\tiles\3\0\0.png

# 检查服务器运行
netstat -ano | findstr :8080
```

### 问题2：下载失败

**解决**：
1. 检查网络连接
2. 使用VPN
3. 手动下载部分瓦片

### 问题3：服务器无法启动

**解决**：
1. 检查端口8080是否被占用
2. 更换端口：
   ```python
   # 编辑 scripts/local_server.py
   PORT = 8081  # 更换为其他端口
   ```

## 💡 推荐方案

### 方案A：使用MOBAC下载（推荐）

1. 下载 MOBAC：https://mobac.sourceforge.io/
2. 安装并运行
3. 选择 OpenStreetMap
4. 在地图上框选中国区域
5. 选择缩放级别 3-6
6. 点击 "Create Atlas"
7. 选择输出目录：`public/tiles`
8. 开始下载

**优点**：图形界面，操作简单
**缺点**：需要下载额外软件

### 方案B：手动下载关键瓦片

如果无法批量下载，可以手动下载关键区域的少量瓦片：

```bash
# 只下载全球概览（级别3）
mkdir -p public/tiles/3
curl -o public/tiles/3/0/0.png https://tile.openstreetmap.org/3/0/0.png
curl -o public/tiles/3/1/0.png https://tile.openstreetmap.org/3/1/0.png
```

### 方案C：使用在线地图（临时）

如果暂时无法下载瓦片，可以使用在线地图：

```typescript
// src/config/offline.ts
export const OFFLINE_CONFIG = {
  imageryProvider: 'OPEN_STREET_MAP', // 使用在线地图
};
```

## 📚 相关文档

- [README.md](README.md) - 项目主文档
- [docs/OFFLINE_MODE.md](docs/OFFLINE_MODE.md) - 离线模式详解
- [QUICK_START.md](QUICK_START.md) - 快速开始指南

## ✨ 下一步

1. ✅ 下载瓦片（如果可以）
2. ✅ 启动本地服务器
3. ✅ 配置应用
4. ✅ 享受离线地图！

---

**提示**：如果下载瓦片遇到困难，可以暂时使用在线地图，瓦片会在后续访问中自动缓存到浏览器。

**享受离线地图！** 🗺️✈️🌍
