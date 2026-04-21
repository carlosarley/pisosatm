"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface BeforeAfterProps {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  label?: string;
}

export default function BeforeAfter({ before, after, label }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseDown = () => {
    dragging.current = true;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };
  const onMouseUp = () => {
    dragging.current = false;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div className="space-y-3">
      {label && (
        <p className="text-xs text-[#A08060] uppercase tracking-wider font-semibold">{label}</p>
      )}
      <div
        ref={containerRef}
        className="relative select-none overflow-hidden rounded-xl cursor-ew-resize shadow-md"
        style={{ aspectRatio: "4/3" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchMove={onTouchMove}
        role="img"
        aria-label={`Comparación antes y después: ${before.alt} / ${after.alt}`}
      >
        {/* DESPUÉS (full width, underneath) */}
        <div className="absolute inset-0">
          <Image src={after.src} alt={after.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" quality={88} />
          <div className="absolute bottom-3 right-3 bg-[#B5651D] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
            Después
          </div>
        </div>

        {/* ANTES (clipped left side) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <div className="absolute inset-0" style={{ width: containerRef.current?.offsetWidth ?? 400 }}>
            <Image src={before.src} alt={before.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" quality={88} />
          </div>
          <div className="absolute bottom-3 left-3 bg-[#5C3D20] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
            Antes
          </div>
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
          style={{ left: `${position}%` }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-xl flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5651D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
              <polyline points="9 18 15 12 9 6" transform="translate(6,0)" />
            </svg>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-[#A08060]">← Arrastra para comparar →</p>
    </div>
  );
}
