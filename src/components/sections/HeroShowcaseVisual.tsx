"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

export function HeroShowcaseVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 8).toFixed(2)),
      rotateY: Number((px * 9).toFixed(2)),
    });
  }

  function handlePointerLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[560px] select-none py-4"
    >
      {/* Ambient gradient aura behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/18 via-[#7C3AED]/14 to-[#06B6D4]/18 blur-2xl"
      />

      {/* 3D Tilt Stage */}
      <div
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="relative transition-transform duration-300 ease-out will-change-transform"
      >
        {/* Main Elevated Visual Frame */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white/95 p-3 shadow-2xl shadow-blue-950/10 backdrop-blur-md">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
            <div className="relative h-full w-full animate-float-slow">
              <Image
                src="/images/hero-showcase.jpg"
                alt="SR SOLUTIONS 3D digital engineering and modern software architecture showcase"
                fill
                priority
                data-nopin="nopin"
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover scale-[1.03] transition-transform duration-500 ease-out"
              />
            </div>
          </div>

          {/* Subtle bottom status bar */}
          <div className="mt-3 flex items-center justify-between px-2 pb-1">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06B6D4]" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                Concept → Architecture → Launch
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              SR SOLUTIONS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
