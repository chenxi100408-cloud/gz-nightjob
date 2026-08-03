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

const NEWS = [
  {
    title: "广州夜场行业 2026 上半年人才需求增长 23%",
    summary: "据广州市娱乐行业协会最新数据，2026 年上半年广州高端夜场人才需求同比增长 23%，其中 KTV 服务员、调酒师、私人会所管家缺口最大...",
    date: "2026-08-01",
  },
  {
    title: "如何选择正规夜场工作？5 大辨别技巧",
    summary: "夜场招聘鱼龙混杂，本文教你 5 个辨别正规雇主的方法：查看营业执照、实地考察、先面试后入职、不交押金、签正规合同...",
    date: "2026-07-28",
  },
  {
    title: "广州天河区高端会所招聘礼仪/接待",
    summary: "天河区多家五星级私人会所现面向社会招聘礼仪接待人员，要求形象佳、气质好、身高 165cm 以上，月薪 1.5-3 万...",
    date: "2026-07-25",
  },
  {
    title: "夜场工作安全须知：保护自己很重要",
    summary: "夜场工作环境复杂，新人入职前必读：核实雇主身份、保留合同副本、设置紧急联系人、不接受客户私下邀约...",
    date: "2026-07-20",
  },
];

export default function NewsPage() {
  const jobs = loadJobs();

  return (
    <Layout
      current="/news"
      jobs={jobs}
      banner="行业资讯"
      description="广州夜场行业最新动态"
      title="行业资讯"
    >
      <ul className="space-y-3">
        {NEWS.map((n, i) => (
          <li key={i} className="bg-black border border-gold/30 hover:border-gold rounded-lg p-4 cursor-pointer transition-all hover:shadow-lg hover:shadow-gold/20">
            <h3 className="text-gold font-bold text-lg">{n.title}</h3>
            <p className="text-gray-300 text-sm mt-2 line-clamp-3">{n.summary}</p>
            <p className="text-xs text-gray-500 mt-2">📅 {n.date}</p>
          </li>
        ))}
      </ul>
    </Layout>
  );
}