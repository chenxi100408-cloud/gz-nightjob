#!/usr/bin/env node
/**
 * AI 每日生成岗位脚本（广州夜场）
 * 用法: node scripts/generate-jobs.js
 * 输出: data/jobs.json + public/jobs.json
 * 需要环境变量: OPENAI_API_KEY, OPENAI_BASE_URL
 */

const fs = require("fs");
const path = require("path");
const OpenAI = require("openai").default || require("openai");

const apiKey = process.env.OPENAI_API_KEY;
const baseURL = process.env.OPENAI_BASE_URL || "https://apihub.agnes-ai.com/v1";
const model = process.env.AI_MODEL || "agnes-2.0-flash";

if (!apiKey) {
  console.error("[错误] 未设置 OPENAI_API_KEY 环境变量");
  console.error("       Windows PowerShell: $env:OPENAI_API_KEY=\"***\"");
  process.exit(1);
}

const openai = new OpenAI({ apiKey, baseURL });

const CITIES = ["天河", "越秀", "海珠", "番禺", "白云", "荔湾", "黄埔", "南沙", "花都", "从化"];
const VENUES = ["KTV", "酒店", "夜总会", "高端会所", "演艺吧", "私人会所", "商务会所", "迪斯科", "酒吧"];
const SHIFTS = ["晚班 19:00-02:00", "晚班 20:00-03:00", "晚班 21:00-04:00", "晚班 18:00-00:00", "轮班制"];

const SYSTEM_PROMPT = `你是广州夜场招聘编辑，擅长用简洁、专业、略带诱惑力的中文文案。
你必须以严格的 JSON 格式输出，不要任何 markdown 代码块标记。`;

const USER_PROMPT = `生成 3 条广州夜场招聘岗位，要求：
1. 必须是纯 JSON，格式：{"jobs": [{"title": "...", "content": "...", "salary": "...", "city": "天河/越秀/海珠/番禺/白云/荔湾/黄埔", "venueType": "KTV/酒店/夜总会/高端会所/演艺吧", "shift": "晚班时段", "tags": "tag1,tag2,tag3"}]}
2. title 吸引人，10-25 字
3. content 50-100 字，描述岗位要求、薪资、福利，要专业可信
4. salary 必须使用人民币单位，格式如 "8K-1.5万/月"、"1.5-3万/月"。真实参考范围：
   - KTV 迎宾/服务员：5K-8K/月
   - KTV/酒吧调酒师：8K-1.5万/月
   - 夜总会服务员：8K-1.5万/月
   - 私人会所茶艺师：8K-1.2万/月
   - 私人会所管家/接待：1.5-3万/月
   - 酒店前台：5K-8K/月
   - 酒店餐饮服务员：4.5K-6K/月
   - 演艺吧歌手/舞蹈：8K-2万/月
   - DJ 师：1-3万/月
   不要写虚高薪资（如 "3-5万"、"日结2000"等不合法描述）
5. tags 用逗号分隔，2-4 个关键词，如 "提成,包住,五险"
6. city 必须从 ${JSON.stringify(CITIES)} 中选
7. venueType 必须从 ${JSON.stringify(VENUES)} 中选
8. shift 必须从 ${JSON.stringify(SHIFTS)} 中选`;

async function generateJobs() {
  const res = await openai.chat.completions.create({
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: USER_PROMPT },
    ],
    response_format: { type: "json_object" },
    temperature: 0.9,
  });

  const raw = res.choices[0].message.content || "{}";
  const parsed = JSON.parse(raw);
  if (!parsed.jobs || !Array.isArray(parsed.jobs)) {
    throw new Error("AI 返回的数据缺少 jobs 数组");
  }
  return parsed.jobs;
}

function loadExistingJobs() {
  const p = path.join(__dirname, "..", "data", "jobs.json");
  if (!fs.existsSync(p)) return [];
  try {
    return JSON.parse(fs.readFileSync(p, "utf-8"));
  } catch {
    return [];
  }
}

function saveJobs(jobs) {
  const p = path.join(__dirname, "..", "data", "jobs.json");
  fs.writeFileSync(p, JSON.stringify(jobs, null, 2), "utf-8");
  console.log(`[完成] 已写入 ${jobs.length} 条岗位到 ${p}`);
}

async function main() {
  console.log("[开始] 调用 AI 生成新岗位...");
  const existing = loadExistingJobs();
  const nextId = existing.length > 0 ? Math.max(...existing.map((j) => j.id || 0)) + 1 : 1;

  let newJobs;
  try {
    const generated = await generateJobs();
    newJobs = generated.slice(0, 3).map((j, i) => ({
      id: nextId + i,
      title: j.title,
      slug: `${j.city}-${j.venueType}-${Date.now()}-${i}`.replace(/\s+/g, "-"),
      content: j.content,
      salary: j.salary,
      city: j.city,
      venueType: j.venueType,
      shift: j.shift,
      tags: Array.isArray(j.tags) ? j.tags.join(",") : j.tags,
      publishedAt: new Date().toISOString(),
    }));
  } catch (err) {
    console.error("[错误] AI 生成失败", err.message);
    process.exit(1);
  }

  const merged = [...newJobs, ...existing].slice(0, 50);
  saveJobs(merged);

  const pubPath = path.join(__dirname, "..", "public", "jobs.json");
  fs.mkdirSync(path.dirname(pubPath), { recursive: true });
  fs.writeFileSync(pubPath, JSON.stringify(merged, null, 2), "utf-8");
  console.log(`[完成] 已同步到 public/jobs.json`);

  console.log(`\n[摘要] 现有 ${merged.length} 条岗位，新增 ${newJobs.length} 条`);
  newJobs.forEach((j, i) => {
    console.log(`  ${i + 1}. ${j.title} (${j.city} · ${j.salary})`);
  });
}

main().catch((err) => {
  console.error("[崩溃]", err);
  process.exit(1);
});