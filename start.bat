@echo off
REM 正方形填色游戏 - Windows 快速启动脚本

echo 🎨 正方形填色游戏 - 启动脚本
echo ================================
echo.

REM 检查是否已安装依赖
if not exist "node_modules\" (
    echo 📦 安装根目录依赖...
    call npm install
)

if not exist "backend\node_modules\" (
    echo 📦 安装后端依赖...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules\" (
    echo 📦 安装前端依赖...
    cd frontend
    call npm install
    cd ..
)

echo.
echo ✅ 依赖安装完成
echo.
echo 🚀 启动开发服务器...
echo    后端: http://localhost:3333
echo    前端: http://localhost:4242
echo.
echo 按 Ctrl+C 停止服务器
echo.

REM 启动开发服务器
call npm run dev

