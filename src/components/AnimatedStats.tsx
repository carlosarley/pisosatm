"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: string;
  label: string;
}

function parseValue(value: string): { num: number; suffix: string } {
  const suffix = value.replace(/[0-9]/g, "");
  const num = parseInt(value.replace(/[^0-9]/g, ""), 10);
  return { num, suffix };
}

function Counter({
  end,
  suffix,
  duration = 2200,
  started,
}: {
  end: number;
  suffix: string;
  duration?: number;
  started: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    let raf: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started, end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function AnimatedStats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#3D2B1F]">
      {stats.map((s, i) => {
        const { num, suffix } = parseValue(s.value);
        return (
          <div key={s.label} className="py-7 px-6 lg:px-8 group">
            <p
              className="text-4xl font-bold text-[#D4943A] mb-1 tabular-nums"
              style={{
                transitionDelay: `${i * 120}ms`,
              }}
            >
              <Counter end={num} suffix={suffix} started={started} duration={2000 + i * 150} />
            </p>
            <p className="text-xs text-[#A08060] uppercase tracking-wider leading-snug">{s.label}</p>
          </div>
        );
      })}
    </div>
  );
}
