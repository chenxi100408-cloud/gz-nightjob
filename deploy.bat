@echo off
chcp 65001 > nul
setlocal

echo ============================================
echo   香港夜场招聘网 - 一键部署脚本
echo ============================================
echo.

REM 步骤 1: 检查环境
echo [1/5] 检查 Node.js...
where node > nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到 Node.js，请先安装 Node.js 18+
    pause
    exit /b 1
)

REM 步骤 2: 检查 out 目录
echo [2/5] 检查构建产物 out/ ...
if not exist "out" (
    echo [提示] 找不到 out 目录，正在构建...
    call npm run build
    if errorlevel 1 (
        echo [错误] 构建失败
        pause
        exit /b 1
    )
)

REM 步骤 3: 检查 FTP 配置
echo [3/5] 检查 FTP 配置...
if "%FTP_HOST%"=="" set FTP_HOST=host2103518441.xincache1.cn
if "%FTP_USER%"=="" set FTP_USER=host2103518441
if "%FTP_PASSWORD%"=="" set FTP_PASSWORD=tthappy520
echo        主机: %FTP_HOST%
echo        账号: %FTP_USER%

REM 步骤 4: 上传
echo [4/5] 上传文件到虚拟主机...
echo.
node scripts/upload.js
if errorlevel 1 (
    echo [错误] 上传失败
    pause
    exit /b 1
)

echo.
echo [5/5] 完成！
echo ============================================
echo   部署成功！请访问阿里云提供的临时域名测试
echo ============================================
echo.
pause