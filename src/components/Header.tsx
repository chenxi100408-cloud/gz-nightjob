import Link from "next/link";

interface HeaderProps {
  current?: string;
}

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/ktv", label: "KTV招聘" },
  { href: "/hotel", label: "酒店招聘" },
  { href: "/nightclub", label: "夜总会招聘" },
  { href: "/club", label: "会所招聘" },
  { href: "/news", label: "资讯" },
  { href: "/contact", label: "联系我们" },
];

export default function Header({ current = "/" }: HeaderProps) {
  return (
    <header className="bg-black border-b-2 border-gold">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-yellow-700 flex items-center justify-center text-black font-bold text-lg shadow-lg">
              夜
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gold tracking-wider" style={{ fontFamily: "Georgia, serif" }}>
                广州夜场招聘
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">GUANGZHOU NIGHTLIFE JOBS</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm text-gray-300">📞 24小时热线</span>
            <span className="text-gold font-bold">17266833479</span>
          </div>
        </div>

        <nav className="mt-4 border-t border-gray-800 pt-3">
          <ul className="flex flex-wrap gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-4 py-2 rounded inline-block transition-all ${
                    current === item.href
                      ? "bg-gold text-black font-bold"
                      : "text-gray-300 hover:bg-gray-900 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}