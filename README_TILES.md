# 离线地图瓦片快速指南

## 🚀 快速开始

### 步骤 1: 下载瓦片

```bash
# 进入项目目录
cd 3DWorldofAviation

# 运行下载脚本
python scripts/download_tiles.py
```

**下载区域**：中国全境（缩放级别 3-11）  
**预估时间**：10-30 分钟（取决于网络）  
**预估大小**：200-500 MB

### 步骤 2: 启动本地服务器

```bash
# 新开一个终端
python scripts/offline_server.py
```

服务器将在 `http://localhost:8080` 启动

### 步骤 3: 更新应用配置

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  // ... 其他配置
  
  // 使用本地瓦片
  imageryProvider: 'LOCAL',
  localTileServer: 'http://localhost:8080',
};
```

编辑 `src/components/globe/CesiumViewer.tsx`：

```typescript
const IMAGERY_SOURCES = {
  LOCAL: {
    url: 'http://localhost:8080/{z}/{x}/{y}.png',
    credit: 'Local OpenStreetMap Tiles',
  },
  // ... 其他地图源
};
```

### 步骤 4: 重启应用

```bash
# 停止开发服务器（Ctrl+C）
# 重新启动
npm run dev
```

访问 http://localhost:3000 即可使用离线地图

## 📥 下载选项

### 选项 A: 中国全境（推荐）

运行脚本自动下载：
```bash
python scripts/download_tiles.py
```

**区域**：北纬 18-54°，东经 73-135°  
**级别**：缩放 3-11  
**大小**：300-500 MB

### 选项 B: 只下载主要城市

编辑 `scripts/download_tiles.py` 中的区域配置：

```python
# 主要城市（北京、上海、广州等）
MAJOR_CITIES = {
    'beijing': (39.9, 116.4),
    'shanghai': (31.2, 121.5),
    # 添加更多城市...
}

ZOOM_LEVELS = range(10, 16)  # 更高缩放级别
```

### 选项 C: 使用第三方工具

**推荐工具**：

1. **MOBAC** (https://mobac.sourceforge.io/)
   - 图形界面
   - 操作简单

2. **SAS.Planet** (https://github.com/sasgis/sas.planet)
   - 下载快速
   - 功能强大

## 🔧 自定义配置

### 修改下载区域

编辑 `scripts/download_tiles.py`：

```python
# 全球
GLOBAL_BOUNDS = {
    'min_lat': -90,
    'max_lat': 90,
    'min_lon': -180,
    'max_lon': 180,
}

# 欧洲
EUROPE_BOUNDS = {
    'min_lat': 35,
    'max_lat': 72,
    'min_lon': -25,
    'max_lon': 45,
}
```

### 修改缩放级别

```python
# 低级别（全球概览）
MIN_ZOOM = 2
MAX_ZOOM = 8

# 中级别（区域视图）
MIN_ZOOM = 6
MAX_ZOOM = 12

# 高级别（城市细节）
MIN_ZOOM = 10
MAX_ZOOM = 16
```

## 📊 存储空间参考

| 区域 | 级别 | 大小 |
|------|------|------|
| 中国全境 | 3-11 | 300-500 MB |
| 中国全境 | 3-13 | 1-2 GB |
| 主要城市 | 10-15 | 500 MB |
| 北京/上海 | 10-15 | 100 MB |

## 🌐 服务器地址

本地服务器启动后可用：

- http://localhost:8080/3/0/1.png
- http://localhost:8080/10/500/400.png

## ⚠️ 注意事项

1. **网络要求**：首次下载需要稳定的网络连接
2. **存储空间**：确保有足够的磁盘空间
3. **服务器性能**：首次加载可能较慢
4. **瓦片更新**：定期重新下载以获取最新地图

## 🔄 更新瓦片

定期更新以获取最新地图数据：

```bash
# 删除旧瓦片
rm -rf offline-tiles

# 重新下载
python scripts/download_tiles.py
```

## 💡 提示

- 从低缩放级别开始，逐步下载高级别
- 优先下载常用区域
- 瓦片会被浏览器缓存，后续访问更快
- 可以同时运行多个下载脚本分段下载

## 📞 获取帮助

如有问题，请参考：
- [docs/DOWNLOAD_TILES.md](docs/DOWNLOAD_TILES.md) - 详细下载指南
- [docs/OFFLINE_MODE.md](docs/OFFLINE_MODE.md) - 离线模式配置

---

**享受离线地图的便利！** 🗺️✈️
