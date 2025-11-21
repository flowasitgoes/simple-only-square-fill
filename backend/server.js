const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3333;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 静态文件服务 - 提供前端构建后的文件
app.use(express.static(path.join(__dirname, '../frontend/dist/frontend/browser')));

// API 路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务器运行正常' });
});

// 设备配置 API
app.get('/api/config/device', (req, res) => {
  const deviceType = req.query.type || 'desktop';
  
  const configs = {
    mobile: { gridSize: 3, canvasSize: 'auto' },
    tablet: { gridSize: 5, canvasSize: 'auto' },
    desktop: { gridSize: 7, canvasSize: 'auto' }
  };
  
  res.json({
    deviceType,
    config: configs[deviceType] || configs.desktop
  });
});

// 游戏进度 API（后续扩展）
app.post('/api/game/save', (req, res) => {
  // TODO: 实现游戏进度保存逻辑
  const { userId, gameState } = req.body;
  res.json({ success: true, message: '游戏进度已保存' });
});

app.get('/api/game/load/:userId', (req, res) => {
  // TODO: 实现游戏进度加载逻辑
  const { userId } = req.params;
  res.json({ success: true, gameState: null });
});

// 所有其他路由返回前端应用
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/frontend/browser/index.html'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📱 API 端点: http://localhost:${PORT}/api`);
});

module.exports = app;

