# 离线模式说明

## 🚀 快速开始

本项目已配置为**离线可用**模式，开箱即用。

### 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问应用
http://localhost:3000
```

### 特点

- ✅ **无需 Cesium Ion Token**
- ✅ **开源地图（OpenStreetMap）**
- ✅ **本地地形（Ellipsoid）**
- ✅ **离线机场和航班数据**
- ⚠️ **地图瓦片需要网络加载**

## 📦 开箱即用的功能

| 功能 | 状态 | 说明 |
|------|------|------|
| 3D 地球渲染 | ✅ | CesiumJS + Resium |
| 机场数据 | ✅ | 70个全球主要机场 |
| 航班数据 | ✅ | 5个模拟航班 |
| 地图影像 | ⚠️ | OpenStreetMap（需要网络） |
| 地形服务 | ✅ | 本地椭圆体地形 |
| 相机控制 | ✅ | 飞行、缩放、拖拽 |

## 🔧 离线配置

### 修改地图源

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  // 选择地图源
  imageryProvider: 'CARTODB_POSITRON', // 可选: OPEN_STREET_MAP | STAMEN_TERRAIN | CARTODB_POSITRON
  
  // 其他配置...
};
```

### 可用的地图源

1. **OpenStreetMap**（默认）
   - 全球覆盖
   - 适合通用用途

2. **Stamen Terrain**
   - 地形风格
   - 适合展示地形

3. **CartoDB Positron**
   - 简洁风格
   - 适合暗色主题

## 📊 网络依赖

### 轻度离线（当前）

```
需要网络：地图瓦片加载
✅ 离线：应用逻辑、机场数据、航班数据、地形
```

### 完全离线（高级）

需要配置本地瓦片服务器：

```bash
# 1. 下载离线地图瓦片
# 推荐工具：MOBAC, SAS.Planet

# 2. 部署本地瓦片服务器
docker run -d -p 8080:80 \
  -v /path/to/tiles:/usr/share/nginx/html:ro \
  nginx:alpine

# 3. 更新配置
export const IMAGERY_SOURCES = {
  LOCAL: {
    url: 'http://localhost:8080/{z}/{x}/{y}.png',
    credit: 'Local Tiles',
  }
};
```

## 🐛 故障排除

### 问题：地图不显示

**原因**：首次加载需要网络下载瓦片

**解决**：
1. 检查网络连接
2. 等待瓦片加载完成
3. 查看浏览器控制台错误信息

### 问题：地形看起来很平

**原因**：使用本地椭圆体地形，无真实高度数据

**解决**：
如需真实地形，可配置 Cesium Ion：
1. 注册 [Cesium Ion](https://cesium.com/ion/)
2. 获取免费 Token
3. 更新配置

## 📚 更多文档

- [离线模式详细配置](docs/OFFLINE_MODE.md)
- [技术架构文档](docs/ARCHITECTURE.md)
- [开发指南](docs/DEVELOPMENT_GUIDE.md)

## 💡 提示

- **首次使用**：确保网络连接以加载地图瓦片
- **离线使用**：瓦片会被浏览器缓存，后续访问更快
- **性能优化**：地图瓦片会自动缓存，无需额外配置

---

**享受离线开发的便利！** 🌍✈️
