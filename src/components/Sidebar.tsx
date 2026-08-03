import Link from "next/link";

interface Job {
  id: number;
  title: string;
  city: string;
  venueType: string;
  publishedAt: string;
  salary: string;
}

interface SidebarProps {
  jobs: Job[];
}

export default function Sidebar({ jobs }: SidebarProps) {
  // 取最近 8 条
  const latest = [...jobs]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 8);

  // 热门分类
  const categories = [
    { href: "/ktv", label: "KTV招聘", count: jobs.filter((j) => j.venueType?.includes("KTV")).length },
    { href: "/hotel", label: "酒店招聘", count: jobs.filter((j) => j.venueType?.includes("酒店")).length },
    { href: "/nightclub", label: "夜总会招聘", count: jobs.filter((j) => j.venueType?.includes("夜总会")).length },
    { href: "/club", label: "会所招聘", count: jobs.filter((j) => j.venueType?.includes("会所")).length },
  ];

  return (
    <aside className="space-y-6">
      {/* 最新发布 */}
      <div className="bg-black border border-gold rounded-lg p-4">
        <h3 className="text-gold font-bold text-lg mb-3 pb-2 border-b border-gold/30">
          🔥 最新发布
        </h3>
        <ul className="space-y-3">
          {latest.map((j) => (
            <li key={j.id} className="text-sm">
              <Link href="/" className="block hover:text-gold transition-colors">
                <div className="text-gray-200 font-medium line-clamp-1">{j.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(j.publishedAt).toLocaleDateString("zh-CN")} · {j.city}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 招聘分类 */}
      <div className="bg-black border border-gold rounded-lg p-4">
        <h3 className="text-gold font-bold text-lg mb-3 pb-2 border-b border-gold/30">
          📂 招聘分类
        </h3>
        <ul className="space-y-2">
          {categories.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="flex justify-between items-center text-gray-200 hover:text-gold transition-colors py-1"
              >
                <span>{c.label}</span>
                <span className="text-xs text-gray-500">{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 联系信息 */}
      <div className="bg-gradient-to-br from-gold/10 to-black border border-gold rounded-lg p-4">
        <h3 className="text-gold font-bold text-lg mb-2">📞 联系我们</h3>
        <p className="text-sm text-gray-300 mb-2">免费咨询 · 24小时在线</p>
        <p className="text-2xl font-bold text-gold">17266833479</p>
        <Link
          href="/contact"
          className="mt-3 block text-center bg-gold text-black py-2 rounded font-bold hover:bg-yellow-500 transition-colors"
        >
          在线咨询
        </Link>
      </div>
    </aside>
  );
}