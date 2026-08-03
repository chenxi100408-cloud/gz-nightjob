"use client";

import { useState } from "react";
import JobDetail from "./JobDetail";

export interface Job {
  id: number;
  title: string;
  slug: string;
  content: string;
  salary: string;
  city: string;
  venueType: string;
  shift: string;
  tags: string;
  publishedAt: string;
}

interface JobListProps {
  jobs: Job[];
  emptyMessage?: string;
}

export default function JobList({ jobs, emptyMessage = "暂无岗位" }: JobListProps) {
  const [selected, setSelected] = useState<Job | null>(null);

  if (jobs.length === 0) {
    return (
      <div className="bg-black border border-gold/30 rounded-lg p-12 text-center">
        <p className="text-gray-400">{emptyMessage}</p>
        <p className="text-sm text-gray-600 mt-2">AI 每天 8:00 自动更新</p>
      </div>
    );
  }

  return (
    <>
      <ul className="space-y-3">
        {jobs.map((j) => (
          <li
            key={j.id}
            onClick={() => setSelected(j)}
            className="bg-black border border-gold/30 hover:border-gold rounded-lg p-4 cursor-pointer transition-all hover:shadow-lg hover:shadow-gold/20 group"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-gold to-yellow-700 rounded flex items-center justify-center text-black font-bold text-2xl shadow-md">
                {j.city.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-gold font-bold text-lg group-hover:text-yellow-300 transition-colors line-clamp-1">
                    {j.title}
                  </h3>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {new Date(j.publishedAt).toLocaleDateString("zh-CN")}
                  </span>
                </div>
                <p className="text-sm text-gray-300 mt-1 line-clamp-2">
                  {j.content}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs bg-gold/20 text-gold px-2 py-0.5 rounded">
                    📍 {j.city}
                  </span>
                  <span className="text-xs bg-gray-800 text-gray-300 px-2 py-0.5 rounded">
                    🏛 {j.venueType}
                  </span>
                  <span className="text-xs bg-red-900/30 text-red-300 px-2 py-0.5 rounded">
                    💰 {j.salary}
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <JobDetail job={selected} onClose={() => setSelected(null)} />
    </>
  );
}