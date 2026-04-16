# 🚀 快速开始

## 一键部署离线瓦片

```bash
# 进入项目目录
cd 3DWorldofAviation

# 运行一键部署
python scripts/quick_start.py
```

这将自动完成：
1. 下载中国区域瓦片（缩放级别3-8）
2. 启动本地瓦片服务器
3. 配置应用使用本地瓦片

## 手动部署

### 步骤1: 下载瓦片

```bash
python scripts/simple_download.py
```

**下载内容**：
- 区域：中国全境（北纬 18-54°，东经 73-135°）
- 缩放级别：3-8（共6个级别）
- 预估瓦片：~1,000 个
- 预估大小：~15 MB
- 预估时间：2-5 分钟

### 步骤2: 启动本地服务器

```bash
python scripts/local_server.py
```

服务器将在 `http://localhost:8080` 启动

### 步骤3: 重启应用

```bash
npm run dev
```

访问 http://localhost:3000 即可使用离线地图

## 📊 配置说明

### 已自动配置

应用已配置为使用本地瓦片：

```typescript
// src/config/offline.ts
imageryProvider: 'LOCAL',
localTileServer: 'http://localhost:8080',
```

### 瓦片URL格式

```
http://localhost:8080/{z}/{x}/{y}.png
```

示例：
```
http://localhost:8080/3/0/1.png
http://localhost:8080/5/10/5.png
http://localhost:8080/8/150/80.png
```

## 🗂️ 目录结构

```
public/tiles/
├── 3/
│   ├── 0/
│   │   └── 0.png
│   └── 1/
│       └── 0.png
├── 4/
│   └── ...
├── 5/
└── ...
```

## 📥 脚本说明

| 脚本 | 说明 | 用途 |
|------|------|------|
| `simple_download.py` | 下载瓦片 | 下载简化版瓦片 |
| `local_server.py` | 瓦片服务器 | 提供本地瓦片服务 |
| `quick_start.py` | 一键部署 | 自动下载并启动 |

## 🌐 工作流程

```
1. 运行 quick_start.py
   ↓
2. 自动下载瓦片（3-8级别）
   ↓
3. 启动本地服务器
   ↓
4. 配置应用使用本地瓦片
   ↓
5. 重启应用（npm run dev）
   ↓
6. 访问 http://localhost:3000
```

## ⚡ 性能

| 指标 | 数值 |
|------|------|
| 瓦片总数 | ~1,000 |
| 总大小 | ~15 MB |
| 缩放级别 | 3-8 |
| 启动速度 | 快速 |
| 离线完整性 | 完全离线 |

## 🐛 故障排除

### 问题：下载失败

**解决**：
1. 检查网络连接
2. 重试下载
3. 手动下载

### 问题：服务器无法启动

**解决**：
1. 检查端口 8080 是否被占用
2. 更换端口：编辑 `scripts/local_server.py`

### 问题：瓦片显示空白

**解决**：
1. 确认瓦片已下载完成
2. 确认服务器正在运行
3. 检查浏览器控制台错误

## 📚 相关文档

- [README.md](README.md) - 项目主文档
- [docs/OFFLINE_MODE.md](docs/OFFLINE_MODE.md) - 离线模式详解
- [docs/DOWNLOAD_TILES.md](docs/DOWNLOAD_TILES.md) - 详细下载指南

---

**快速命令**：

```bash
# 下载并启动
python scripts/quick_start.py

# 或分步执行
python scripts/simple_download.py
python scripts/local_server.py
```

**享受离线地图！** 🗺️✈️
