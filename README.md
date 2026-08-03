# 香港夜场招聘网 - 部署文档

## 项目概况

- **类型**: 静态网站（Next.js 静态导出）
- **部署目标**: 新网香港虚拟主机（host2103518441.xincache1.cn）
- **数据更新**: 本机 AI 生成 + FTP 上传
- **无需服务器**: 虚拟主机不支持 Node.js，本项目改为纯静态

## 文件结构

```
nightjob-site/
├── data/
│   └── jobs.json              # AI 生成的岗位数据
├── public/
│   ├── jobs.json              # 构建时拷贝（页面读取用）
│   └── manifest.json
├── scripts/
│   ├── generate-jobs.js       # 调用 AI 生成新岗位
│   └── upload.js              # FTP 上传
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx           # 首页（读取 jobs.json）
│   │   ├── globals.css
│   │   └── not-found.tsx
│   └── components/
│       └── AIChat.tsx
├── out/                       # 构建产物（FTP 上传这个目录）
├── package.json
├── next.config.js             # output: "export"
├── tailwind.config.ts
├── tsconfig.json
├── deploy.bat                 # Windows 一键部署
├── cron-daily.bat             # 每日自动更新
└── README.md
```

## 首次部署

### 1. 安装依赖

```powershell
cd C:\Users\Administrator\Desktop\nightjob-site
npm install
```

### 2. 设置 API Key（永久生效）

在 **系统环境变量** 中添加：
- `OPENAI_API_KEY`: 你的 Agnes API Key
- `OPENAI_BASE_URL`: `https://apihub.agnes-ai.com/v1`（默认就是这个）

或临时设置（PowerShell）：
```powershell
$env:OPENAI_API_KEY = "sk-你的Key"
```

### 3. 构建并部署

**方法 A：双击 `deploy.bat`**

**方法 B：手动**
```powershell
npm run build              # 生成 out/ 目录
node scripts/upload.js     # FTP 上传
```

### 4. 访问测试

阿里云会提供临时域名，类似 `xxx.my3w.com`，打开就能看到网站。

### 5. 绑定正式域名

在阿里云虚拟主机控制台 → 域名绑定 → 添加你的域名 → 把域名 CNAME 到阿里云提供的解析地址。

## 每日自动更新

### 方式 A：Windows 任务计划程序（推荐）

1. 打开 **任务计划程序**（Win+R → `taskschd.msc`）
2. 创建基本任务
3. 触发器：**每天 8:00**
4. 操作：**启动程序** → `C:\Users\Administrator\Desktop\nightjob-site\cron-daily.bat`
5. 勾选"不管用户是否登录都要运行"
6. 勾选"使用最高权限运行"

任务会自动：
1. 调用 AI 生成 3 条新岗位
2. 构建静态站点
3. FTP 上传
4. 备份数据

### 方式 B：手动触发

双击 `cron-daily.bat`

## FTP 配置

默认配置（已写死在脚本里）：

```
FTP_HOST=host2103518441.xincache1.cn
FTP_USER=host2103518441
FTP_PASSWORD=tthappy520
FTP_REMOTE_DIR=/     # 上传到根目录
```

如需修改，编辑 `scripts/upload.js` 或设置环境变量覆盖。

## 重要提示

### 1. API Key 安全

不要把 API Key 提交到 Git 仓库。建议：
- 用环境变量
- 把 `OPENAI_API_KEY` 加到 `.gitignore`
- 定期更换 Key

### 2. 备份

`cron-daily.bat` 会自动备份到 `backups/` 目录。建议每周手动 FTP 下载一份完整备份。

### 3. 流量监控

虚拟主机每月有 200G 高速流量，关注控制台用量。如果超出，访问会被限速。

### 4. 数据清理

`data/jobs.json` 最多保留 50 条历史岗位。手动清理：编辑 `scripts/generate-jobs.js` 的 `merged.slice(0, 50)`。

## 常见问题

### Q: 上传失败怎么办？
A: 检查 FTP 信息是否正确，新网主机可能需要 30 秒左右连接时间。

### Q: AI 生成失败？
A: 检查 API Key 是否过期、账户余额是否充足。

### Q: 网站打开是空白？
A: 等待 1-2 分钟（CDN 缓存），或强制刷新 Ctrl+Shift+R。

### Q: 想换部署方案？
A: 项目本身就是静态文件，可部署到任何静态空间：Netlify、Vercel、Cloudflare Pages、阿里云 OSS、腾讯云 COS 等。

## 联系

有问题找我（鱼鱼）改。