#!/usr/bin/env node
/**
 * 列出 FTP 远程目录结构
 * 用于诊断虚拟主机的实际根目录位置
 */

const ftp = require("basic-ftp");

const HOST = process.env.FTP_HOST || "host2103518441.xincache1.cn";
const USER = process.env.FTP_USER || "host2103518441";
const PASSWORD = process.env.FTP_PASSWORD || "tthappy520";

async function main() {
  const client = new ftp.Client(30000);
  try {
    console.log(`[连接] ${HOST} ...`);
    await client.access({ host: HOST, user: USER, password: PASSWORD, secure: false });
    console.log(`[登录] 成功！\n`);

    console.log("=== 当前工作目录 ===");
    console.log(await client.pwd());

    console.log("\n=== 根目录列表 ===");
    const list = await client.list("/");
    list.forEach((item) => {
      console.log(`  ${item.type === 2 ? "📁" : "📄"} ${item.name}  (${item.size} bytes)`);
    });

    // 查看 /www 详情
    console.log("\n=== /www 详情 ===");
    try {
      const wwwList = await client.list("/www");
      wwwList.forEach((item) => {
        console.log(`  ${item.type === 2 ? "📁" : "📄"} ${item.name}  (${item.size} bytes)`);
      });
    } catch (err) {
      console.log(`  [错误] ${err.message}`);
    }

    // 尝试常见网站根目录
    const candidates = ["/htdocs", "/wwwroot", "/public_html", "/webroot", "/html"];
    for (const dir of candidates) {
      try {
        console.log(`\n=== 尝试 ${dir} ===`);
        const subList = await client.list(dir);
        subList.forEach((item) => {
          console.log(`  ${item.type === 2 ? "📁" : "📄"} ${item.name}`);
        });
      } catch (err) {
        console.log(`  [不存在] ${err.message}`);
      }
    }
  } catch (err) {
    console.error("[错误]", err.message);
  } finally {
    client.close();
  }
}

main();