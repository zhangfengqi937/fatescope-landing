"use client";
import { useEffect, useState } from "react";

export default function Page() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = 70; // 目标百分比
    const duration = 1800; // 动画时长 1.8s
    const stepTime = 20;   // 每帧间隔 (ms)
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setProgress(Math.floor(start));
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen grid place-items-center p-6 brand-split-bg">
      <article className="glass glass-3d max-w-xl w-full p-8 text-center">
        <h1 className="text-2xl font-semibold mb-4">FateScope App — Coming Soon</h1>

        <p className="text-slate-600">正在打磨体验，敬请期待。</p>
        <p className="text-slate-600 mb-6">Polishing the experience. Stay tuned.</p>

        {/* Glass 风格进度条 */}
        <div className="text-left mb-1 text-xs text-slate-500">Progress</div>
        <div
          className="w-full h-4 glass-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Launch progress"
        >
          <div className="glass-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-1 text-right text-xs text-slate-500">{progress}%</div>

        {/* 链接 */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <a href="https://fatescope.com" className="text-sm underline text-slate-600 hover:text-slate-800">
            ↩ Back fatescope.com
          </a>
          <a
            href="https://www.instagram.com/fatescope.app/" // 换成你的 IG
            className="text-sm underline text-slate-600 hover:text-slate-800"
            target="_blank"
            rel="noopener noreferrer"
          >
            📷 Instagram
          </a>
          <p
            className="text-sm  text-slate-600 hover:text-slate-800"
          >
            ✉️ Email: contact@fatescope.com
          </p>
        </div>
      </article>
    </main>
  );
}
