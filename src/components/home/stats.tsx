"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";
import { Counter } from "@/components/ui/counter";

export function StatsBlock() {
  return (
    <section className="relative -mt-px border-y border-white/10 bg-gradient-to-b from-ink-900 to-ink-950">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.08 }}
                className="group relative"
              >
                <div className="absolute -inset-2 -z-10 rounded-3xl bg-blood-500/0 blur-2xl transition group-hover:bg-blood-500/15" />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                    <Icon className="h-4 w-4 text-blood-400" />
                  </span>
                  <span className="font-display text-5xl uppercase leading-none text-white sm:text-6xl">
                    <Counter value={stat.value} decimals={stat.value < 10 ? 1 : 0} />
                    <span className="text-blood-400">{stat.suffix}</span>
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
