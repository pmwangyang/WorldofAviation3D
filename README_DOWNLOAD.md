# 离线地图瓦片配置说明

## ✅ 已完成的工作

### 1. 应用配置已完成
- ✅ 配置文件已更新：`src/config/offline.ts`
- ✅ CesiumViewer已配置使用本地瓦片
- ✅ 瓦片目录已设置：`public/tiles/`

### 2. 应用当前状态
- ✅ 离线地形服务已启用（本地椭圆体）
- ⚠️ 地图瓦片需要下载后使用

## 📥 下载瓦片的方法

由于自动下载脚本遇到了一些技术问题，请您选择以下任一方式下载瓦片：

### 方法一：使用MOBAC（推荐）⭐

1. **下载MOBAC**
   - 访问：https://mobac.sourceforge.io/
   - 下载并解压

2. **运行MOBAC**
   ```bash
   cd C:\MOBAC
   java -jar MOBAC.jar
   ```

3. **配置下载**
   - 地图源：OpenStreetMap
   - 缩放级别：选择 3-6（推荐）或 3-8
   - 区域：在地图上框选中国区域

4. **下载瓦片**
   - 点击 "Create Atlas"
   - 选择格式：PNG
   - 输出目录：`C:\Users\Administrator\Documents\iflow\3DWorldofAviation\public\tiles`
   - 开始下载

**优点**：图形界面，操作简单  
**缺点**：需要下载额外软件

---

### 方法二：手动下载关键瓦片

如果只需要基本的地图显示，可以手动下载少量关键瓦片：

#### 只下载全球概览（级别3）

在浏览器中访问以下URL下载：
- https://tile.openstreetmap.org/3/0/0.png
- https://tile.openstreetmap.org/3/0/1.png
- https://tile.openstreetmap.org/3/0/2.png
- https://tile.openstreetmap.org/3/0/3.png
- https://tile.openstreetmap.org/3/0/4.png
- https://tile.openstreetmap.org/3/0/5.png
- https://tile.openstreetmap.org/3/0/6.png
- https://tile.openstreetmap.org/3/1/0.png 到 3/1/6.png
- https://tile.openstreetmap.org/3/2/0.png 到 3/2/6.png
- https://tile.openstreetmap.org/3/3/0.png 到 3/3/6.png
- https://tile.openstreetmap.org/3/4/0.png 到 3/4/6.png
- https://tile.openstreetmap.org/3/5/0.png 到 3/5/6.png
- https://tile.openstreetmap.org/3/6/0.png 到 3/6/6.png
- https://tile.openstreetmap.org/3/7/0.png 到 3/7/6.png

**保存到**：`public/tiles/3/{x}/{y}.png`

---

### 方法三：使用在线地图（临时方案）

如果您暂时无法下载瓦片，可以使用在线地图：

编辑 `src/config/offline.ts`：

```typescript
export const OFFLINE_CONFIG = {
  imageryProvider: 'OPEN_STREET_MAP', // 使用在线地图
  localTileServer: 'http://localhost:8080',
};
```

这样应用会使用OpenStreetMap在线瓦片，瓦片会被浏览器自动缓存。

---

## 🚀 启动本地瓦片服务器

### 步骤1：确保瓦片已下载
```
public/tiles/
├── 3/
│   ├── 0/
│   │   ├── 0.png
│   │   └── 1.png
│   └── 1/
│       └── 0.png
└── ...
```

### 步骤2：启动服务器

```bash
# 方法1：使用Python内置服务器
cd public/tiles
python -m http.server 8080

# 方法2：使用脚本（如果修复后可用）
python scripts/local_server.py
```

服务器将在 `http://localhost:8080` 启动

### 步骤3：验证服务器

浏览器访问：
```
http://localhost:8080/3/0/0.png
```

应该显示一个PNG图片

---

## 🎯 配置应用

应用已配置好使用本地瓦片，配置如下：

### 配置文件：`src/config/offline.ts`

```typescript
export const OFFLINE_CONFIG = {
  imageryProvider: 'LOCAL',           // 使用本地瓦片
  localTileServer: 'http://localhost:8080',
  useOfflineTerrain: true,            // 使用本地地形
  showOfflineIndicator: true,         // 显示离线指示器
};
```

### Cesium配置：`src/components/globe/CesiumViewer.tsx`

```typescript
const localUrl = `${OFFLINE_CONFIG.localTileServer}/{z}/{x}/{y}.png`;
const imageryProvider = new Cesium.OpenStreetMapImageryProvider({
  url: localUrl,
  credit: 'Local OpenStreetMap Tiles',
  maximumLevel: 8,
});
```

---

## 🧪 测试步骤

### 1. 启动瓦片服务器
```bash
cd public/tiles
python -m http.server 8080
```

### 2. 测试瓦片访问
浏览器访问：`http://localhost:8080/3/0/0.png`

### 3. 启动应用
```bash
npm run dev
```

### 4. 访问应用
浏览器访问：`http://localhost:3000`

### 5. 验证结果
- ✅ 应该显示3D地球
- ✅ 应该使用本地瓦片地图
- ✅ 可以缩放和拖拽
- ✅ 可以点击机场查看详情

---

## 📊 瓦片统计

| 缩放级别 | 覆盖范围 | 瓦片数 | 大小 | 建议 |
|---------|---------|--------|------|------|
| 3 | 全球 | ~50 | ~1 MB | ✅ 基础 |
| 4 | 全球 | ~200 | ~3 MB | ✅ 基础 |
| 5 | 全球 | ~800 | ~12 MB | ✅ 推荐 |
| 6 | 全球 | ~3,200 | ~50 MB | ✅ 推荐 |
| 7 | 中国 | ~12,000 | ~180 MB | ⚠️ 可选 |
| 8 | 中国 | ~48,000 | ~720 MB | ⚠️ 可选 |

**推荐配置**：
- 最小：级别 3-5（约 16 MB）
- 标准：级别 3-6（约 65 MB）
- 完整：级别 3-8（约 1 GB）

---

## 🐛 常见问题

### Q1：无法下载瓦片？

**解决方案**：
1. 使用VPN
2. 使用MOBAC工具
3. 使用在线地图临时方案
4. 手动下载少量关键瓦片

### Q2：服务器无法启动？

**解决方案**：
1. 检查端口8080是否被占用
2. 更换端口：
   ```bash
   python -m http.server 8081
   ```
3. 更新配置中的端口号

### Q3：瓦片显示空白？

**解决方案**：
1. 确认瓦片文件存在
2. 确认服务器正在运行
3. 确认URL配置正确
4. 检查浏览器控制台错误

### Q4：瓦片显示不完整？

**解决方案**：
1. 下载更多缩放级别
2. 下载更广的区域
3. 检查瓦片文件是否损坏

---

## 🎉 完成后的效果

完成瓦片下载和配置后，您将拥有：

- ✅ **完全离线的地图瓦片** - 无需网络即可显示地图
- ✅ **快速的地图加载** - 本地瓦片加载更快
- ✅ **3D地形显示** - 本地椭圆体地形
- ✅ **完整的应用功能** - 机场、航班、交互功能

---

## 📞 获取帮助

如果遇到问题：
1. 查看控制台错误信息
2. 检查瓦片文件是否正确
3. 确认服务器配置正确
4. 参考文档：docs/OFFLINE_MODE.md

---

**提示**：如果暂时无法下载瓦片，可以先使用在线地图方案（编辑配置文件），瓦片会在浏览器中自动缓存部分常用区域。

**享受离线地图！** 🗺️✈️🌍
