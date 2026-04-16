# 🌍 离线地图使用指南

## 🚀 快速开始（3步完成）

### 步骤 1: 下载离线瓦片

```bash
# 运行下载脚本（Windows）
start_download.bat

# 或手动运行
python scripts/download_tiles.py
```

**下载内容**：
- 区域：中国全境（北纬 18-54°，东经 73-135°）
- 缩放级别：3-11（共 9 个级别）
- 预估大小：200-500 MB
- 预估时间：10-30 分钟

### 步骤 2: 启动本地服务器

```bash
# 新开一个终端，运行：
start_server.bat

# 或手动运行
python scripts/offline_server.py
```

服务器将在 `http://localhost:8080` 启动

### 步骤 3: 更新应用配置

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  // ...
  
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
  // ...
};
```

### 步骤 4: 重启应用

```bash
# 停止当前应用（Ctrl+C）
npm run dev
```

访问 http://localhost:3000 即可使用离线地图！

## 📥 下载选项

### 选项 1：中国全境（推荐）

运行自动下载脚本：
```bash
python scripts/download_tiles.py
```

### 选项 2：只下载主要城市

编辑 `scripts/download_tiles.py`，修改区域：

```python
# 只下载主要城市
MAJOR_CITIES = {
    'beijing': (39.9, 116.4),
    'shanghai': (31.2, 121.5),
    'guangzhou': (23.1, 113.3),
    'shenzhen': (22.5, 114.1),
}

# 提高缩放级别
MIN_ZOOM = 10
MAX_ZOOM = 15
```

### 选项 3：使用第三方工具

**MOBAC** (图形界面)
1. 下载：https://mobac.sourceforge.io/
2. 选择区域和缩放级别
3. 点击下载

**SAS.Planet** (更快速)
1. 下载：https://github.com/sasgis/sas.planet
2. 选择中国区域
3. 选择缩放级别 3-12
4. 开始下载

## 📊 存储空间参考

| 区域 | 缩放级别 | 大小 | 时间 |
|------|---------|------|------|
| 中国全境 | 3-11 | 200-500 MB | 10-30 分钟 |
| 中国全境 | 3-12 | 500 MB - 1 GB | 30-60 分钟 |
| 主要城市 | 10-15 | 100-200 MB | 5-15 分钟 |
| 单个城市 | 10-15 | 20-50 MB | 1-5 分钟 |

## 🌐 服务器配置

### 启动服务器

```bash
# Windows
start_server.bat

# 或手动
python scripts/offline_server.py
```

### 验证服务器

浏览器访问：
```
http://localhost:8080/3/0/1.png
```

应该显示一个 PNG 瓦片图片

### 配置应用

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  useOfflineTerrain: true,
  imageryProvider: 'LOCAL',  // 使用本地瓦片
  localTileServer: 'http://localhost:8080',
  showOfflineIndicator: true,
};
```

编辑 `src/components/globe/CesiumViewer.tsx`：

```typescript
const IMAGERY_SOURCES = {
  LOCAL: {
    url: 'http://localhost:8080/{z}/{x}/{y}.png',
    credit: 'Local Tiles',
  },
  // 其他地图源...
};
```

## 🐛 常见问题

### Q1: 下载失败？

**检查**：
- 网络连接是否正常
- 是否有防火墙阻止
- OpenStreetMap 服务器是否可达

**解决**：
```bash
# 测试连接
curl -I https://tile.openstreetmap.org/3/0/1.png
```

### Q2: 服务器无法启动？

**检查**：
- 端口 8080 是否被占用
- Python 是否已安装

**解决**：
```bash
# 检查端口占用
netstat -ano | findstr :8080

# 更换端口（编辑 scripts/offline_server.py）
PORT = 8081  # 更换为其他端口
```

### Q3: 瓦片显示空白？

**检查**：
- 瓦片文件是否存在
- 服务器是否正常运行
- URL 配置是否正确

**解决**：
```bash
# 检查瓦片文件
ls offline-tiles/3/0/1.png

# 检查服务器日志
python scripts/offline_server.py
```

### Q4: 存储空间不足？

**解决**：
- 删除不需要的瓦片
- 降低缩放级别
- 使用外部硬盘

## 🔄 更新瓦片

定期更新以获取最新地图：

```bash
# 1. 停止服务器
# Ctrl+C

# 2. 删除旧瓦片
rm -rf offline-tiles

# 3. 重新下载
python scripts/download_tiles.py

# 4. 启动服务器
python scripts/offline_server.py
```

## 💡 高级技巧

### 1. 增量更新

只下载新增或更新的瓦片：

```python
# 在 download_tiles.py 中启用增量更新
if output_path.exists():
    # 跳过已存在的瓦片
    continue
```

### 2. 多区域合并

下载多个区域并合并：

```bash
# 下载中国
python scripts/download_tiles.py  # 配置中国区域

# 下载日本
python scripts/download_tiles.py  # 配置日本区域

# 合并到同一目录
mv japan-tiles/* offline-tiles/
```

### 3. 压缩存储

节省存储空间：

```bash
# 压缩
tar -czvf tiles.tar.gz offline-tiles/

# 解压使用
tar -xzvf tiles.tar.gz
```

## 📚 相关文档

- [README.md](README.md) - 项目主文档
- [docs/OFFLINE_MODE.md](docs/OFFLINE_MODE.md) - 离线模式详解
- [docs/DOWNLOAD_TILES.md](docs/DOWNLOAD_TILES.md) - 下载工具详解
- [scripts/README.md](scripts/README.md) - 脚本使用说明

## ⚙️ 维护建议

### 定期维护

1. **每周**：检查瓦片更新
2. **每月**：清理缓存和不必要文件
3. **每季度**：重新下载重要区域

### 备份

```bash
# 备份瓦片
cp -r offline-tiles tiles-backup-$(date +%Y%m%d)

# 备份配置
cp src/config/offline.ts config-backup/
```

### 监控

```bash
# 检查瓦片完整性
find offline-tiles -type f | wc -l

# 检查瓦片大小
du -sh offline-tiles/
```

## 🎯 最佳实践

1. **从小开始**：先下载低缩放级别，确认效果后再下载高级别
2. **分批下载**：不要一次下载太多瓦片
3. **定期更新**：保持地图数据新鲜
4. **多地备份**：防止数据丢失
5. **监控存储**：避免存储空间不足

## 📞 获取帮助

遇到问题？
1. 查看本指南的故障排除部分
2. 查看详细文档：docs/DOWNLOAD_TILES.md
3. 检查脚本 README：scripts/README.md

## ✨ 总结

完成以下步骤即可实现完全离线：

1. ✅ 下载瓦片（只需一次）
2. ✅ 启动本地服务器
3. ✅ 配置应用使用本地瓦片
4. ✅ 享受离线地图！

**总耗时**：30 分钟（首次下载）  
**后续使用**：无需网络，真正离线！

---

**享受离线地图的便利！** 🗺️✈️🌍
