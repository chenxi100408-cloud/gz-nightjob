@echo off
chcp 65001 > nul
setlocal

REM ============================================
REM  每日自动生成岗位 + 上传脚本
REM  用法: 加入 Windows 任务计划程序，每天 8:00 触发
REM ============================================

REM 设置 API Key（首次使用请改成你自己的）
if "%OPENAI_API_KEY%"=="" set OPENAI_API_KEY=你的Agnes-API-Key

REM 设置 FTP（脚本里已经有默认值，可选覆盖）
if "%FTP_HOST%"=="" set FTP_HOST=host2103518441.xincache1.cn
if "%FTP_USER%"=="" set FTP_USER=host2103518441
if "%FTP_PASSWORD%"=="" set FTP_PASSWORD=tthappy520

REM 切换到脚本所在目录
cd /d "%~dp0"

echo ============================================
echo   [%date% %time%] 开始每日自动更新
echo ============================================

REM 步骤 1: AI 生成新岗位
echo.
echo [1/4] 调用 AI 生成新岗位...
node scripts/generate-jobs.js
if errorlevel 1 (
    echo [错误] AI 生成失败，终止
    exit /b 1
)

REM 步骤 2: 构建静态站点
echo.
echo [2/4] 构建静态站点...
call npm run build
if errorlevel 1 (
    echo [错误] 构建失败，终止
    exit /b 1
)

REM 步骤 3: 上传到虚拟主机
echo.
echo [3/4] 上传到虚拟主机...
node scripts/upload.js
if errorlevel 1 (
    echo [错误] 上传失败，终止
    exit /b 1
)

REM 步骤 4: 备份本地数据
echo.
echo [4/4] 备份数据到 backups 目录...
if not exist "backups" mkdir backups
copy /Y "data\jobs.json" "backups\jobs-%date:~0,4%%date:~5,2%%date:~8,2%-%time:~0,2%%time:~3,2%.json" > nul 2>&1

echo.
echo ============================================
echo   [%date% %time%] 每日更新完成！
echo ============================================
exit /b 0