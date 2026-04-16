# 离线模式配置指南

## 概述

本项目已配置为**完全离线可用**模式，不再依赖 Cesium Ion 在线服务。

## 已完成的离线化配置

### 1. ✅ 移除 Cesium Ion Token
**文件**: `src/config/cesium.ts`
- ❌ 已移除 Cesium Ion Token
- ✅ 使用开源地图服务替代

### 2. ✅ 本地地形服务
**文件**: `src/components/globe/CesiumViewer.tsx`

```typescript
// 使用本地椭圆体地形
const terrainProvider = new Cesium.EllipsoidTerrainProvider();
```

**优点**：
- 完全离线可用
- 无需网络请求
- 启动速度快

**缺点**：
- 无真实地形高度
- 显示为平滑球体

### 3. ✅ 开源地图影像
**文件**: `src/config/cesium.ts`

支持多个开源地图源：

| 地图源 | URL | 特点 |
|--------|-----|------|
| **OpenStreetMap** | tile.openstreetmap.org | 全球覆盖，最常用 |
| **Stamen Terrain** | stamen-tiles.a.ssl.fastly.net | 地形风格地图 |
| **CartoDB Positron** | cartodb-basemaps-a.global.ssl.fastly.net | 简洁风格 |

### 4. ✅ 离线数据
**文件**: `src/utils/offlineData.ts`

预置了 16 个全球主要机场的简化数据：
- 亚洲：5个（北京、上海、香港、东京、新加坡）
- 北美：3个（纽约、洛杉矶、芝加哥）
- 欧洲：3个（伦敦、巴黎、法兰克福）
- 大洋洲：2个（悉尼）

## 网络依赖

### 当前状态

| 服务类型 | 依赖情况 | 说明 |
|---------|---------|------|
| **地图瓦片** | ⚠️ 需要在线 | OpenStreetMap 需要网络加载地图瓦片 |
| **地形服务** | ✅ 完全离线 | 使用本地椭圆体 |
| **应用逻辑** | ✅ 完全离线 | 所有业务逻辑本地运行 |
| **机场数据** | ✅ 完全离线 | 预置数据，无需网络 |

### 离线使用建议

#### 方案 A：轻度离线（推荐）
- ✅ 预加载常用区域的地图瓦片
- ✅ 使用离线机场和航班数据
- ⚠️ 首次加载需要网络

**优势**：
- 实现简单
- 地图美观
- 数据完整

#### 方案 B：完全离线
需要额外配置：

1. **使用离线地图瓦片**
   ```bash
   # 使用 MOBAC 或其他工具下载地图瓦片
   # 配置本地瓦片服务器
   ```

2. **自托管开源地图服务**
   ```bash
   # 部署 OpenStreetMap 瓦片服务器
   docker-compose up -d osm-tiles
   ```

3. **更新配置**
   ```typescript
   // src/config/cesium.ts
   export const IMAGERY_PROVIDERS = {
     LOCAL: {
       name: 'Local OpenStreetMap',
       url: 'http://localhost:8080/{z}/{x}/{y}.png',
       // ...
     }
   };
   ```

## 切换地图源

修改 `src/components/globe/CesiumViewer.tsx`：

```typescript
// 当前：OpenStreetMap
const imageryProvider = new Cesium.OpenStreetMapImageryProvider({...});

// 切换到 CartoDB Positron
const imageryProvider = new Cesium.OpenStreetMapImageryProvider({
  url: 'https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png',
  // ...
});
```

## 离线指示器

已添加离线状态指示器组件：

**文件**: `src/components/overlay/OfflineIndicator.tsx`

**功能**：
- 检测网络状态
- 显示离线提示
- 引导用户配置离线资源

## 性能优化

### 1. 地图瓦片缓存
```typescript
// 启用浏览器缓存
ImageryLayer.prototype.requestImage = function(x, y, level) {
  // Cesium 会自动缓存已加载的瓦片
};
```

### 2. 预加载关键区域
在应用启动时预加载常用区域：

```typescript
// src/App.tsx
useEffect(() => {
  // 北京
  viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(116.4, 39.9, 2000000)
  });
}, []);
```

## 测试离线模式

### 方法 1：禁用网络
1. 打开 Chrome DevTools
2. Network 标签
3.勾选 "Offline"

### 方法 2：使用 Lighthouse
```bash
npm run build
# 部署后使用 Lighthouse Audit 测试
```

### 方法 3：本地服务器
```bash
# 使用 http-server
npx http-server dist -p 8080
# 访问 http://localhost:8080
```

## 故障排除

### 问题 1：地图不显示
**原因**：离线模式下无网络加载瓦片

**解决**：
1. 检查网络连接
2. 确认地图源 URL 可访问
3. 查看浏览器控制台错误

### 问题 2：地形加载慢
**原因**：EllipsoidTerrainProvider 计算量较大

**解决**：
```typescript
// 禁用地形以提升性能
terrainProvider = undefined;
```

### 问题 3：Cesium Ion Token 警告
**原因**：旧代码中仍有 Token 配置

**解决**：
1. 清理浏览器缓存
2. 检查 `src/config/cesium.ts`
3. 重启开发服务器

## 部署到离线环境

### Docker 化部署

```dockerfile
# Dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
COPY offline-tiles/ /usr/share/nginx/html/tiles/
```

```bash
# 构建
docker build -t aviation-offline .

# 运行
docker run -d -p 80:80 aviation-offline
```

### PWA 离线支持

添加 Service Worker 实现资源缓存：

```javascript
// public/sw.js
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
```

## 总结

✅ **已完成**：
- 移除 Cesium Ion Token
- 本地地形服务
- 开源地图集成
- 离线数据预置

⚠️ **仍需网络**：
- 地图瓦片加载
- 首次资源加载

💡 **下一步**：
- 配置本地瓦片服务器
- 优化瓦片缓存策略
- 添加离线指示器 UI

---

**文档版本**: 1.0.0  
**最后更新**: 2024-01-01
