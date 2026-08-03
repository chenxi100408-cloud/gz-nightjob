import fs from "fs";
import path from "path";
import Layout from "@/components/Layout";
import JobList, { type Job } from "@/components/JobList";

function loadJobs(): Job[] {
  const candidates = [
    path.join(process.cwd(), "public", "jobs.json"),
    path.join(process.cwd(), "data", "jobs.json"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      try {
        return JSON.parse(fs.readFileSync(p, "utf-8"));
      } catch (err) {
        console.error(`[loadJobs] 解析 ${p} 失败`, err);
      }
    }
  }
  return [];
}

export default function Home() {
  const jobs = loadJobs();

  // 取最近 12 条作为首页展示
  const recent = [...jobs]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 12);

  return (
    <Layout
      current="/"
      jobs={jobs}
      banner="广州高端夜场 · 每日更新"
      description="AI 智能推荐 · 全程免费 · 24小时报名"
      title="最新招聘"
    >
      <JobList jobs={recent} emptyMessage="暂无岗位，等待今日 AI 自动更新..." />
    </Layout>
  );
}