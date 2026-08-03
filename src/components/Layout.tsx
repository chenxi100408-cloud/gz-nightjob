import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import type { Job } from "./JobList";

interface LayoutProps {
  current: string;
  jobs: Job[];
  title?: string;
  description?: string;
  banner?: string;
  children?: React.ReactNode;
  showSidebar?: boolean;
}

export default function Layout({
  current,
  jobs,
  title,
  description,
  banner,
  children,
  showSidebar = true,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Header current={current} />

      {banner && (
        <div className="bg-gradient-to-r from-gold/20 via-black to-gold/20 border-y border-gold/30">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gold tracking-wide" style={{ fontFamily: "Georgia, serif" }}>
              {banner}
            </h2>
            {description && (
              <p className="text-gray-300 mt-2">{description}</p>
            )}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-6">
        {title && (
          <div className="mb-6 border-b border-gold/30 pb-3">
            <h2 className="text-2xl font-bold text-gold">
              {title}
              <span className="text-sm text-gray-400 ml-3 font-normal">
                共 {jobs.length} 条
              </span>
            </h2>
          </div>
        )}

        <div className={showSidebar ? "grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6" : ""}>
          <div>
            {children}
          </div>

          {showSidebar && <Sidebar jobs={jobs} />}
        </div>
      </div>

      <Footer />
    </div>
  );
}