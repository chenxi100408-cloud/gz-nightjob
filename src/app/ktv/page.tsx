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

export default function KtvPage() {
  const all = loadJobs();
  const jobs = all.filter((j) => j.venueType?.includes("KTV"));

  return (
    <Layout
      current="/ktv"
      jobs={all}
      banner="广州 KTV 招聘"
      description="高端连锁 KTV · 服务员/调酒师/迎宾/收银"
      title="KTV 招聘信息"
    >
      <JobList jobs={jobs} emptyMessage="暂无 KTV 岗位，AI 每天 8:00 自动更新" />
    </Layout>
  );
}