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

export default function ClubPage() {
  const all = loadJobs();
  const jobs = all.filter((j) => j.venueType?.includes("会所"));

  return (
    <Layout
      current="/club"
      jobs={all}
      banner="广州会所招聘"
      description="私人会所 · 商务接待/茶艺师/管家/服务员"
      title="会所招聘信息"
    >
      <JobList jobs={jobs} emptyMessage="暂无会所岗位，AI 每天 8:00 自动更新" />
    </Layout>
  );
}