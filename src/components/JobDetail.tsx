"use client";

import { useEffect } from "react";
import type { Job } from "./JobList";

interface JobDetailProps {
  job: Job | null;
  onClose: () => void;
}

export default function JobDetail({ job, onClose }: JobDetailProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (job) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [job, onClose]);

  if (!job) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-black to-gray-900 border-2 border-gold rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gold/30 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gold">{job.title}</h2>
            <p className="text-sm text-gray-400 mt-1">
              {job.city} · {job.venueType} · {new Date(job.publishedAt).toLocaleDateString("zh-CN")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gold text-2xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap gap-3">
            <span className="bg-gold/20 text-gold px-3 py-1 rounded text-sm">
              💰 {job.salary}
            </span>
            <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-sm">
              ⏰ {job.shift}
            </span>
          </div>

          <div>
            <h3 className="text-gold font-bold mb-2">岗位描述</h3>
            <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
              {job.content}
            </p>
          </div>

          {job.tags && (
            <div>
              <h3 className="text-gold font-bold mb-2">福利标签</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.split(",").map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gold/10 text-gold border border-gold/30 px-3 py-1 rounded-full text-xs"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-gold/30 space-y-2">
            <p className="text-sm text-gray-400">📞 24小时报名热线 · 免费咨询</p>
            <p className="text-3xl font-bold text-gold tracking-wider">17266833479</p>
            <p className="text-xs text-gray-500">
              微信：gzv319 · QQ：7839918
            </p>
            <p className="text-xs text-gray-500">
              请说明看到的岗位标题，或直接电话联系。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}