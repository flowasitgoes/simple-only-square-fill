# 🚀 快速开始指南

## 一分钟启动

```bash
# 1. 进入项目目录
cd simple-only-square-fill

# 2. 运行启动脚本
bash start.sh          # macOS/Linux
# 或
start.bat              # Windows

# 3. 打开浏览器访问
# http://localhost:4242
```

就这么简单！启动脚本会自动：
- ✅ 检查并安装所有依赖
- ✅ 启动后端服务器 (端口 3333)
- ✅ 启动前端开发服务器 (端口 4242)

## 手动启动（可选）

如果你喜欢更多控制：

```bash
# 步骤 1: 安装依赖
npm run install:all

# 步骤 2: 启动服务
npm run dev
```

## 测试不同设备

### 桌面浏览器
直接访问 http://localhost:4242
- 应该看到 **7×7 网格**

### 模拟移动设备
1. 打开 Chrome DevTools (F12)
2. 切换设备模式 (Ctrl+Shift+M)
3. 选择设备：
   - iPhone SE → **3×3 网格**
   - iPad → **5×5 网格**
   - iPad Pro → **7×7 网格**

### 真实移动设备
1. 查找电脑 IP 地址：
   ```bash
   # macOS/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```
2. 在移动设备浏览器访问：
   ```
   http://[你的IP地址]:4242
   ```

## 使用说明

1. **选择颜色** - 点击彩色圆形按钮
2. **填色** - 点击网格单元格
3. **取消填色** - 再次点击已填色的单元格
4. **清空** - 点击"清空画布"按钮

## 主要功能验证

- [ ] 网格正确显示
- [ ] 设备信息显示正确的设备类型
- [ ] 点击单元格可以填色
- [ ] 调整窗口大小，画布保持正方形
- [ ] 切换设备类型，网格大小自动调整

## 停止服务

按 `Ctrl+C` 停止服务器

## 需要帮助？

- 📖 完整文档: [README.md](README.md)
- 🧪 测试指南: [TESTING.md](TESTING.md)
- 📊 项目状态: [PROJECT_STATUS.md](PROJECT_STATUS.md)

## 常见问题

**Q: 端口被占用怎么办？**
A: 编辑 `backend/server.js` 修改端口号

**Q: 前端连接不到后端？**
A: 确保后端服务器在运行，检查控制台错误信息

**Q: 依赖安装失败？**
A: 清理缓存后重试：`npm cache clean --force`

---

享受创作的乐趣！🎨

