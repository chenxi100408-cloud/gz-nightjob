import fs from "fs";
import path from "path";
import Layout from "@/components/Layout";
import type { Job } from "@/components/JobList";

function loadJobs(): Job[] {
  const p = path.join(process.cwd(), "public", "jobs.json");
  if (fs.existsSync(p)) {
    try {
      return JSON.parse(fs.readFileSync(p, "utf-8"));
    } catch {}
  }
  return [];
}

export default function ContactPage() {
  const jobs = loadJobs();

  return (
    <Layout
      current="/contact"
      jobs={jobs}
      banner="联系我们"
      description="免费咨询 · 24小时在线 · 多种联系方式"
      showSidebar={false}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 24小时热线 */}
        <div className="bg-gradient-to-br from-gold/10 to-black border-2 border-gold rounded-lg p-6">
          <h3 className="text-gold font-bold text-xl mb-4 pb-2 border-b border-gold/30">📞 24小时报名热线</h3>
          <p className="text-4xl font-bold text-gold tracking-wider">17266833479</p>
          <p className="text-sm text-gray-400 mt-3">免费咨询 · 24小时在线</p>
          <p className="text-xs text-gray-500 mt-1">请说明看到的岗位标题，直接安排面试</p>
        </div>

        {/* 微信咨询 */}
        <div className="bg-black border border-gold rounded-lg p-6">
          <h3 className="text-gold font-bold text-xl mb-4 pb-2 border-b border-gold/30">💬 微信咨询</h3>
          <div className="text-center">
            <div className="inline-block bg-white px-6 py-4 rounded">
              <p className="text-black font-bold text-2xl tracking-wider">gzv319</p>
            </div>
            <p className="text-sm text-gray-400 mt-3">添加微信：<span className="text-gold font-bold">gzv319</span></p>
            <p className="text-xs text-gray-500 mt-1">微信在线 · 发送岗位标题即可</p>
          </div>
        </div>

        {/* QQ */}
        <div className="bg-black border border-gold rounded-lg p-6">
          <h3 className="text-gold font-bold text-xl mb-4 pb-2 border-b border-gold/30">🐧 QQ 联系</h3>
          <p className="text-3xl font-bold text-gold tracking-wider">7839918</p>
          <p className="text-sm text-gray-400 mt-3">添加 QQ：<span className="text-gold font-bold">7839918</span></p>
          <p className="text-xs text-gray-500 mt-1">QQ 在线咨询 · 适合文字沟通</p>
        </div>

        {/* 邮箱 */}
        <div className="bg-black border border-gold rounded-lg p-6">
          <h3 className="text-gold font-bold text-xl mb-4 pb-2 border-b border-gold/30">✉️ 邮箱联系</h3>
          <p className="text-xl font-bold text-gold break-all">7839918@qq.com</p>
          <p className="text-sm text-gray-400 mt-3">邮箱：<span className="text-gold font-bold">7839918@qq.com</span></p>
          <p className="text-xs text-gray-500 mt-1">简历投递 · 商务合作 · 工作日 24h 内回复</p>
        </div>

        {/* 面试地址 */}
        <div className="bg-black border border-gold rounded-lg p-6 md:col-span-2">
          <h3 className="text-gold font-bold text-xl mb-4 pb-2 border-b border-gold/30">📍 面试地址</h3>
          <p className="text-gray-200 leading-relaxed">
            广州市白云区（详细地址报名后电话告知）
          </p>
          <p className="text-sm text-gray-400 mt-3">⏰ 接待时间：每天 14:00 - 22:00</p>
          <p className="text-xs text-gray-500 mt-2">为保护雇主隐私，详细地址在电话确认后告知，请理解</p>
        </div>
      </div>

      {/* 防骗提醒 */}
      <div className="mt-6 bg-gradient-to-br from-red-900/30 to-black border-2 border-red-700 rounded-lg p-6 text-center">
        <h3 className="text-red-400 font-bold text-xl mb-2">⚠️ 防骗提醒</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          本平台所有招聘<strong className="text-gold">不收取任何费用</strong>。<br />
          凡是要求缴纳押金、培训费、服装费的，请直接拒绝并报警。<br />
          请认准官方唯一联系方式：
          <span className="text-gold">📞 17266833479</span> ·
          <span className="text-gold"> 微信 gzv319</span> ·
          <span className="text-gold"> QQ 7839918</span>
        </p>
      </div>
    </Layout>
  );
}