"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

type HeroStatsProps = {
  stats: Stat[];
};

export function HeroStats({ stats }: HeroStatsProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0); // 0 → 1

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    let frame: number;
    const start = performance.now();
    const duration = 1200; // ms

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(1, elapsed / duration);
      setProgress(next);
      if (next < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 divide-y divide-white/10 py-6 md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      {stats.map((stat, idx) => {
        const current = Math.round(stat.value * progress);
        const display =
          stat.value % 1 === 0
            ? `${current}${stat.suffix ?? ""}`
            : `${(stat.value * progress).toFixed(1)}${stat.suffix ?? ""}`;

        return (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center p-2"
          >
            <span className="mb-1 font-heading text-3xl font-bold text-white">
              {display}
            </span>
            <span className="text-sm font-medium uppercase tracking-wider text-gray-300">
              {stat.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}



