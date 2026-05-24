"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState } from "react";

export function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(50);
  const clip = useTransform(x, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(x, (v) => `${v}%`);
  const [dragging, setDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    x.set(Math.max(2, Math.min(98, pct)));
  };

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-white/10"
      onPointerMove={(e) => dragging && handleMove(e.clientX)}
      onPointerDown={(e) => {
        setDragging(true);
        handleMove(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      <Image
        src={after}
        alt={`${alt} after`}
        fill
        sizes="(min-width:1024px) 50vw, 100vw"
        className="object-cover"
      />
      <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
        <Image
          src={before}
          alt={`${alt} before`}
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover grayscale"
        />
      </motion.div>

      <div className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur">
        Before
      </div>
      <div className="absolute right-3 top-3 rounded-full bg-blood-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
        After
      </div>

      <motion.div
        className="absolute inset-y-0 z-10 flex w-px -translate-x-1/2 items-center justify-center bg-white/80"
        style={{ left }}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-2xl ring-4 ring-white/30">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0b0d12"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 6 3 12l6 6" />
            <path d="m15 6 6 6-6 6" />
          </svg>
        </span>
      </motion.div>
    </div>
  );
}
