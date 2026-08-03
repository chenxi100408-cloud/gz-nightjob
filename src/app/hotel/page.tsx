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

export default function HotelPage() {
  const all = loadJobs();
  const jobs = all.filter((j) => j.venueType?.includes("酒店"));

  return (
    <Layout
      current="/hotel"
      jobs={all}
      banner="广州酒店招聘"
      description="五星酒店 · 前台/接待/餐饮服务员/礼宾"
      title="酒店招聘信息"
    >
      <JobList jobs={jobs} emptyMessage="暂无酒店岗位，AI 每天 8:00 自动更新" />
    </Layout>
  );
}