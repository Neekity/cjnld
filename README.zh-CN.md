# 春节高速路况实时监控

基于高德地图的春节期间中国主要国道高速公路实时路况可视化监控平台。

[English](./README.md) | 简体中文

## 功能特性

- 基于高德地图的实时路况图层叠加（深色主题）
- 监控 8 条主要国道高速公路（G1-G6、G15、G25）的实时路况
- 可配置的自动刷新功能（默认 2 分钟）
- 相对时间戳显示（"刚刚"、"2 分钟前"）
- 路况统计仪表板（拥堵率、平均速度）
- 高速公路筛选器（支持全选/取消全选）
- 颜色编码的路况图例（畅通/缓行/拥堵/严重拥堵）
- 响应式布局（支持桌面、平板、移动设备）
- 错误边界与优雅降级
- 指数退避重试机制，提升 API 可靠性

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建工具 | Vite 7 |
| 状态管理 | Zustand 5 |
| HTTP 客户端 | Axios |
| 地图服务 | 高德地图 JS API 2.0 |
| 代码检查 | ESLint 9 |

## 环境要求

- Node.js >= 18
- npm >= 9
- 高德地图 API 密钥（提供免费额度）

## 获取高德地图 API 密钥

1. 访问 [高德开放平台控制台](https://console.amap.com/)
2. 注册或登录您的账号
3. 进入"应用管理" > "我的应用"
4. 点击"创建新应用"，填写应用名称并选择"交通"类别
5. 在应用内点击"添加 Key"：
   - 服务平台：选择"Web端(JS API)"
   - 填写允许的域名（开发环境可使用 `*`）
6. 复制生成的 **Key** 和 **安全密钥**

## 安装配置

```bash
# 克隆仓库
git clone <仓库地址>
cd cjnld

# 安装依赖
npm install

# 配置环境变量
cp .env.local.example .env.local
# 编辑 .env.local 文件，填入您的高德地图 API 密钥和安全密钥
```

## 环境变量

| 变量名 | 必填 | 默认值 | 说明 |
|--------|------|--------|------|
| `VITE_AMAP_KEY` | 是 | — | 高德地图 JS API 密钥 |
| `VITE_AMAP_SECURITY_CODE` | 是 | — | 高德地图安全密钥 |
| `VITE_API_BASE_URL` | 否 | `https://restapi.amap.com/v3` | 高德 REST API 基础 URL |
| `VITE_TRAFFIC_REFRESH_INTERVAL` | 否 | `120000` | 路况数据刷新间隔（毫秒）|
| `VITE_MAP_REFRESH_INTERVAL` | 否 | `60000` | 地图路况图层刷新间隔（毫秒）|

## 开发命令

```bash
# 启动开发服务器
npm run dev

# 类型检查
npx tsc --noEmit

# 代码检查
npm run lint

# 生产构建
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/
│   ├── common/          # ErrorBoundary、Loading 组件
│   ├── map/             # MapContainer（高德地图 + 路况图层）
│   └── traffic/         # TrafficStats、HighwayFilter、TrafficLegend
├── config/
│   └── env.ts           # 环境变量解析
├── hooks/
│   ├── useAutoRefresh.ts  # 可配置的自动刷新（含相对时间戳）
│   ├── useMapInit.ts      # 高德地图 SDK 加载和地图初始化
│   └── useTrafficData.ts  # 路况数据获取（含错误处理）
├── services/
│   ├── api/
│   │   └── gaodeApi.ts    # 高德 REST API 客户端（含重试逻辑）
│   └── mapService.ts      # 高德地图 SDK 加载器和地图工厂
├── stores/
│   ├── mapStore.ts        # 地图实例状态（Zustand）
│   └── trafficStore.ts    # 路况数据和筛选状态（Zustand）
├── types/
│   ├── map.types.ts       # 地图相关 TypeScript 接口
│   ├── traffic.types.ts   # 路况相关 TypeScript 接口
│   └── global.d.ts        # 全局类型声明
├── utils/
│   └── constants.ts       # 高速公路定义、颜色、API 配置
├── App.tsx                # 根布局（头部、地图、侧边栏）
├── App.css                # 应用样式
└── main.tsx               # 入口文件
```

## 部署

### Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 在 Vercel 项目设置中添加环境变量：
   - `VITE_AMAP_KEY`
   - `VITE_AMAP_SECURITY_CODE`
4. 部署 — Vite 会被自动检测

### 手动部署

```bash
npm run build
# 使用任意静态文件服务器托管 dist/ 目录
npx serve dist
```

## 故障排查

**地图无法加载 / 空白屏幕**
- 确认 `.env.local` 中已设置 `VITE_AMAP_KEY` 和 `VITE_AMAP_SECURITY_CODE`
- 检查浏览器控制台是否有高德地图 SDK 错误
- 确保您的 API 密钥已启用"Web端(JS API)"服务
- 验证您的域名在密钥的允许列表中

**路况数据全部显示为"畅通"**
- 高德路况 API 对某些高速公路可能返回有限数据
- 检查浏览器网络标签页查看 API 响应详情
- 验证 API 密钥是否有路况查询权限

**构建失败并出现类型错误**
- 运行 `npx tsc --noEmit` 查看详细的类型错误
- 确保所有依赖已安装：`npm install`

**自动刷新不工作**
- 检查自动刷新是否已暂停（查看头部的"已暂停"按钮）
- 验证网络连接
- 检查浏览器控制台是否有错误

## 监控的高速公路

- **G1** 京哈高速（北京-哈尔滨）
- **G2** 京沪高速（北京-上海）
- **G3** 京台高速（北京-台湾）
- **G4** 京港澳高速（北京-香港-澳门）
- **G5** 京昆高速（北京-昆明）
- **G6** 京藏高速（北京-拉萨）
- **G15** 沈海高速（沈阳-海口）
- **G25** 长深高速（长春-深圳）

## 路况颜色说明

- 🟢 **绿色（畅通）**：车速 > 40 km/h
- 🟡 **黄色（缓行）**：车速 20-40 km/h
- 🟠 **橙色（拥堵）**：车速 10-20 km/h
- 🔴 **红色（严重拥堵）**：车速 < 10 km/h

## 开源协议

MIT

## 致谢

- 地图服务由 [高德地图](https://lbs.amap.com/) 提供
- 构建工具 [Vite](https://vitejs.dev/)
- UI 框架 [React](https://react.dev/)
