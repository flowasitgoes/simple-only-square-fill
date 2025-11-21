# 🎨 正方形填色游戏

基于 Node.js + Angular 的响应式网格填色游戏，自动适配所有设备。

## ✨ 特性

- 🎯 **完全响应式**：自动适配桌面、平板、手机
- 📱 **设备感知**：智能检测并调整网格大小
  - 手机：3×3 网格
  - 平板：5×5 网格  
  - 桌面：7×7 网格
- 👆 **触摸优化**：完整支持触摸和鼠标操作
- 🎨 **多彩填色**：5种预设颜色选择
- 🔄 **实时调整**：窗口大小改变时自动适应

## 🚀 快速开始

### 方式一：使用启动脚本（推荐）

**macOS/Linux:**
```bash
bash start.sh
```

**Windows:**
```bash
start.bat
```

### 方式二：使用 npm 命令

```bash
# 1. 安装所有依赖
npm run install:all

# 2. 启动开发服务器
npm run dev
```

应用将自动打开：
- 🌐 前端：http://localhost:4242
- 🔧 后端 API：http://localhost:3333

## 📁 项目结构

```
simple-only-square-fill/
├── backend/              # Node.js + Express 服务器
│   ├── server.js        # 服务器入口
│   └── package.json     # 后端依赖
├── frontend/            # Angular 应用
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── grid-canvas/    # 网格画布组件
│   │   │   └── services/
│   │   │       └── device-detection.service.ts  # 设备检测服务
│   │   ├── styles.css   # 全局样式
│   │   └── index.html   # 入口 HTML
│   └── proxy.conf.json  # API 代理配置
├── README.md            # 项目说明（本文件）
├── TESTING.md           # 测试指南
├── PROJECT_STATUS.md    # 项目状态
└── package.json         # 根项目配置
```

## 💻 开发命令

```bash
# 安装依赖
npm run install:all        # 安装所有依赖
npm run install:backend    # 仅安装后端依赖
npm run install:frontend   # 仅安装前端依赖

# 开发模式
npm run dev               # 同时启动前后端
npm run dev:backend       # 仅启动后端
npm run dev:frontend      # 仅启动前端

# 生产构建
npm run build             # 构建前端应用
npm start                 # 启动生产服务器
```

## 🧪 测试

详细的测试指南请参考 [TESTING.md](TESTING.md)

### 快速测试步骤

1. 启动应用：`npm run dev`
2. 打开浏览器：http://localhost:4242
3. 调整浏览器窗口大小观察响应式效果
4. 使用 Chrome DevTools 模拟不同设备
5. 点击单元格进行填色测试

## 🛠️ 技术栈

- **后端**：Node.js + Express
- **前端**：Angular 19 + TypeScript
- **样式**：CSS3 (Grid/Flexbox)
- **设备检测**：Browser API

## 📱 设备支持

| 设备类型 | 屏幕宽度 | 网格大小 | 状态 |
|---------|---------|---------|------|
| Mobile  | < 768px | 3×3 | ✅ |
| Tablet  | 768-1023px | 5×5 | ✅ |
| Desktop | ≥ 1024px | 7×7 | ✅ |

## 🌐 浏览器支持

- ✅ Chrome/Edge (最新版)
- ✅ Firefox (最新版)
- ✅ Safari (最新版)
- ✅ iOS Safari (iOS 12+)
- ✅ Chrome for Android

## 📖 使用说明

1. **选择颜色**：点击顶部的彩色圆形按钮
2. **填色**：点击或触摸网格中的单元格
3. **取消填色**：再次点击已填色的单元格
4. **清空画布**：点击"清空画布"按钮

## 🎯 项目状态

✅ 第一阶段已完成！查看 [PROJECT_STATUS.md](PROJECT_STATUS.md) 了解详情。

### 已完成功能
- ✅ 响应式网格系统
- ✅ 设备自动检测和适配
- ✅ 点击/触摸填色功能
- ✅ 前后端架构搭建
- ✅ 现代化 UI 设计

## 📝 API 文档

### GET `/api/health`
健康检查

### GET `/api/config/device?type={deviceType}`
获取设备配置
- 参数：`type` - mobile/tablet/desktop
- 返回：网格配置信息

### POST `/api/game/save`
保存游戏进度（预留）

### GET `/api/game/load/:userId`
加载游戏进度（预留）

## 🐛 故障排除

### 端口被占用
如果 3333 或 4242 端口被占用，可以修改：
- 后端：编辑 `backend/server.js` 的 `PORT` 变量
- 前端：编辑 `frontend/package.json` 的 `start` 脚本修改端口

### 无法连接后端
确保：
1. 后端服务器正在运行
2. 检查 `frontend/proxy.conf.json` 配置
3. 查看浏览器控制台的错误信息

### 移动设备无法访问
1. 确保设备与电脑在同一网络
2. 使用电脑的 IP 地址而非 localhost
3. 检查防火墙设置

## 📄 许可证

ISC

## 👨‍💻 开发

欢迎贡献！这是一个学习项目，展示了如何构建响应式 Web 应用。
# simple-only-square-fill
