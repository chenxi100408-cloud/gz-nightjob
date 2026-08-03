#!/usr/bin/env node
/**
 * FTP 上传静态站点到虚拟主机
 * 用法: node scripts/upload.js
 * 需要环境变量: FTP_HOST, FTP_USER, FTP_PASSWORD
 * 可选: FTP_REMOTE_DIR (默认 "/")
 */

const fs = require("fs");
const path = require("path");
const ftp = require("basic-ftp");

const HOST = process.env.FTP_HOST || "host2103518441.xincache1.cn";
const USER = process.env.FTP_USER || "host2103518441";
const PASSWORD = process.env.FTP_PASSWORD || "tthappy520";
const REMOTE_DIR = process.env.FTP_REMOTE_DIR || "/www";
const LOCAL_DIR = path.join(__dirname, "..", "out");

async function uploadDir(client, localDir, remoteDir) {
  const entries = fs.readdirSync(localDir, { withFileTypes: true });

  // 确保远程目录存在
  try {
    await client.ensureDir(remoteDir);
  } catch (err) {
    console.warn(`[警告] 无法创建远程目录 ${remoteDir}`, err.message);
  }

  for (const entry of entries) {
    const localPath = path.join(localDir, entry.name);
    const remotePath = remoteDir === "/" ? `/${entry.name}` : `${remoteDir}/${entry.name}`;

    if (entry.isDirectory()) {
      console.log(`  [目录] ${remotePath}`);
      await uploadDir(client, localPath, remotePath);
    } else {
      const size = fs.statSync(localPath).size;
      console.log(`  [文件] ${remotePath} (${(size / 1024).toFixed(1)} KB)`);
      await client.uploadFrom(localPath, remotePath);
    }
  }
}

async function main() {
  if (!fs.existsSync(LOCAL_DIR)) {
    console.error(`[错误] 找不到构建目录: ${LOCAL_DIR}`);
    console.error(`       请先运行: npm run build`);
    process.exit(1);
  }

  const client = new ftp.Client(30000);
  client.ftp.verbose = false;

  try {
    console.log(`[连接] ${HOST} ...`);
    await client.access({
      host: HOST,
      user: USER,
      password: PASSWORD,
      secure: false,
    });

    console.log(`[登录] 成功！`);
    console.log(`[上传] 本地: ${LOCAL_DIR}`);
    console.log(`[上传] 远程: ${REMOTE_DIR}`);
    console.log(``);

    await uploadDir(client, LOCAL_DIR, REMOTE_DIR);

    console.log(``);
    console.log(`[完成] ✅ 上传成功！`);
    console.log(`[提示] 访问网站测试: http://${HOST.replace(/\..*/, "")}.your-domain.com`);
  } catch (err) {
    console.error(`[错误] 上传失败:`, err.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

main();