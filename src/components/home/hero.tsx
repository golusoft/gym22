"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Phone, Sparkles } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { SITE } from "@/lib/site";

const headlines = [
  "Transform Your Body.",
  "Transform Your Life.",
  "Train Like A Beast.",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 lg:pb-32">
      {/* Cinematic background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/75 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-radial-glow opacity-70" />
        <div className="absolute inset-0 bg-hero-grid bg-[size:56px_56px] opacity-[0.07]" />
      </div>

      {/* Floating glow blobs */}
      <motion.div
        className="absolute -top-20 right-[10%] -z-10 h-72 w-72 rounded-full bg-blood-500/30 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[10%] left-[5%] -z-10 h-72 w-72 rounded-full bg-neon-ember/20 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
      />

      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              <Sparkles className="h-3 w-3 text-neon-gold" />
              Sheikhpura&apos;s #1 Premium Unisex Gym
            </motion.div>

            <h1 className="mt-6 font-display text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]">
              <span className="block">{headlines[0]}</span>
              <span className="block text-gradient-blood">
                {headlines[1]}
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-3 block text-3xl text-white/80 sm:text-4xl lg:text-5xl"
              >
                {headlines[2]}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              World-class equipment. Elite coaches. A community that pushes you
              to greatness. This isn&apos;t just a gym — it&apos;s where ordinary
              people forge extraordinary versions of themselves.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link href="/contact" className="btn-primary">
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/membership" className="btn-ghost">
                Join Now
              </Link>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  Call now
                  <span className="block text-xs text-white/50">
                    {SITE.phone}
                  </span>
                </span>
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-neon-gold text-neon-gold"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-white">
                  {SITE.rating}
                </span>
                <span className="text-sm text-white/60">
                  ({SITE.reviewCount}+ reviews)
                </span>
              </div>
              <div className="hidden h-6 w-px bg-white/10 sm:block" />
              <div className="text-sm text-white/70">
                <span className="font-semibold text-white">1,200+ </span>
                lives transformed
              </div>
              <div className="hidden h-6 w-px bg-white/10 sm:block" />
              <div className="text-sm text-white/70">
                <span className="font-semibold text-white">100% </span>
                free trial
              </div>
            </motion.div>
          </div>

          {/* Floating glass cards */}
          <div className="lg:col-span-5">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="glass-card glass-card-hover relative overflow-hidden p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blood-400">
                    Live Now
                  </p>
                  <span className="flex items-center gap-2 text-xs text-white/60">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    {new Date().toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <Stat label="Active Now" value={48} suffix="" />
                  <Stat label="Today's Visits" value={186} suffix="+" />
                  <Stat label="Calories Burned" value={42} suffix="K" />
                  <Stat label="PRs Hit" value={9} suffix="" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="glass-card glass-card-hover relative mt-5 flex items-center gap-4 p-5"
              >
                <button className="relative flex h-14 w-14 flex-none items-center justify-center rounded-full bg-blood-gradient ring-1 ring-white/20">
                  <Play className="ml-0.5 h-5 w-5 text-white" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-blood-500/40" />
                </button>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Watch the gym tour (60s)
                  </p>
                  <p className="text-xs text-white/60">
                    Take the cinematic tour of our floor
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="glass-card glass-card-hover absolute -bottom-6 -left-6 hidden w-64 p-4 sm:block"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Latest Member
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Aman just lost 16 kg
                </p>
                <p className="text-xs text-white/60">in 6 months</p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "82%" }}
                    transition={{ duration: 1.4, delay: 1.2 }}
                    className="h-full rounded-full bg-blood-gradient"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 rounded-full bg-blood-400 animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl text-white">
        <Counter value={value} />
        {suffix}
      </p>
    </div>
  );
}
