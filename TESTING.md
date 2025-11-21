# 测试指南

## 启动应用

### 方式一：同时启动前后端（推荐）

```bash
npm run dev
```

### 方式二：分别启动

```bash
# 终端 1 - 启动后端
cd backend
npm run dev

# 终端 2 - 启动前端
cd frontend
npm start
```

应用将在以下地址运行：
- 前端：http://localhost:4242
- 后端：http://localhost:3333

## 测试响应式效果

### 1. 桌面浏览器测试

1. 打开 http://localhost:4242
2. 应该看到一个 7×7 的网格画布
3. 调整浏览器窗口大小，观察画布是否保持正方形并自适应

**预期行为：**
- 画布保持正方形
- 网格线清晰可见
- 可以点击单元格进行填色
- 窗口大小改变时画布动态调整

### 2. 移动设备测试（Chrome DevTools）

1. 打开 Chrome 浏览器，访问 http://localhost:4242
2. 按 F12 打开开发者工具
3. 点击设备工具栏图标（或按 Ctrl+Shift+M / Cmd+Shift+M）
4. 选择不同的设备预设：

**iPhone SE (375x667)**
- 应该显示 3×3 网格
- 触摸设备标识为"是"
- 画布适配小屏幕

**iPad (768x1024)**
- 应该显示 5×5 网格
- 触摸设备标识为"是"
- 画布适配中等屏幕

**iPad Pro (1024x1366)**
- 应该显示 7×7 网格（桌面模式）
- 画布适配大屏幕

### 3. 真实移动设备测试

#### iOS 设备
1. 确保移动设备与电脑在同一网络
2. 找到电脑的 IP 地址（如：192.168.1.100）
3. 在 iOS 设备的 Safari 浏览器中访问：http://[你的IP]:4242
4. 测试触摸填色功能

#### Android 设备
1. 确保移动设备与电脑在同一网络
2. 找到电脑的 IP 地址
3. 在 Android 设备的 Chrome 浏览器中访问：http://[你的IP]:4242
4. 测试触摸填色功能

### 4. 不同浏览器测试

测试以下浏览器的兼容性：
- ✅ Chrome / Edge (推荐)
- ✅ Firefox
- ✅ Safari (macOS/iOS)
- ✅ Samsung Internet (Android)

## 功能测试清单

### 基础功能
- [ ] 画布正确显示
- [ ] 网格线清晰可见
- [ ] 设备信息正确显示
- [ ] 网格大小根据设备类型自动调整

### 交互功能
- [ ] 点击/触摸单元格可以填色
- [ ] 再次点击可以取消填色
- [ ] 颜色选择器工作正常
- [ ] 清空画布按钮工作正常

### 响应式功能
- [ ] 窗口大小改变时画布正确调整
- [ ] 画布始终保持正方形
- [ ] 不同设备类型显示正确的网格大小
- [ ] 横屏/竖屏切换正常

### 性能测试
- [ ] 页面加载速度快
- [ ] 填色操作流畅无延迟
- [ ] 窗口调整大小时无卡顿
- [ ] 所有网格尺寸性能良好

## 已知的设备配置

| 设备类型 | 屏幕宽度 | 网格大小 | 操作系统检测 |
|---------|---------|---------|------------|
| Mobile  | < 768px | 3×3     | iOS/Android/Web |
| Tablet  | 768-1023px | 5×5  | iOS/Android/Web |
| Desktop | ≥ 1024px | 7×7  | Web |

## 调试技巧

### 查看设备信息
应用顶部会显示当前的设备信息，包括：
- 设备类型（mobile/tablet/desktop）
- 操作系统（iOS/Android/Web）
- 网格大小
- 是否为触摸设备

### 查看控制台日志
打开浏览器控制台（F12），查看以下信息：
- 设备检测结果
- 画布尺寸计算
- 网格大小设置

### 调整配置
如需修改设备配置，编辑：
`frontend/src/app/services/device-detection.service.ts`

```typescript
const configs: Record<string, DeviceConfig> = {
  mobile: { gridSize: 3, cellSize: 'auto' },
  tablet: { gridSize: 5, cellSize: 'auto' },
  desktop: { gridSize: 7, cellSize: 'auto' }
};
```

## 常见问题

### Q: 前端无法连接后端 API
A: 确保后端服务器正在运行（http://localhost:3333），检查 `frontend/proxy.conf.json` 配置。

### Q: 画布不是正方形
A: 检查浏览器是否支持 CSS `aspect-ratio` 属性。对于旧版浏览器，可能需要添加 polyfill。

### Q: 移动设备无法访问
A: 确保：
1. 移动设备与电脑在同一网络
2. 防火墙允许端口 4242
3. 使用电脑的实际 IP 地址，不是 localhost

### Q: 网格大小不正确
A: 刷新页面或调整窗口大小触发重新检测。检查控制台日志确认设备类型检测是否正确。

