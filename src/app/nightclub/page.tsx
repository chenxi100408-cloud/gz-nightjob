import fs from "fs";
import path from "path";
import Layout from "@/components/Layout";
import JobList, { type Job } from "@/components/JobList";

function loadJobs(): Job[] {
  const p = path.join(process.cwd(), "public", "jobs.json");
  if (fs.existsSync(p)) {
    try {
      return JSON.parse(fs.readFileSync(p, "utf-8"));
    } catch {}
  }
  return [];
}

export default function NightclubPage() {
  const all = loadJobs();
  const jobs = all.filter((j) => j.venueType?.includes("夜总会"));

  return (
    <Layout
      current="/nightclub"
      jobs={all}
      banner="广州夜总会招聘"
      description="高端夜总会 · 服务员/调酒师/歌手/领班"
      title="夜总会招聘信息"
    >
      <JobList jobs={jobs} emptyMessage="暂无夜总会岗位，AI 每天 8:00 自动更新" />
    </Layout>
  );
}