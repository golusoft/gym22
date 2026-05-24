"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { FEATURES } from "@/lib/data";

export function Features() {
  return (
    <Section id="why-us">
      <div className="container-x">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={
            <>
              Built for people who refuse to settle for{" "}
              <span className="text-gradient-blood">average</span>.
            </>
          }
          description="Six reasons our members say this is the most premium fitness experience in Bihar — and why they never look back."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05 }}
                className="glass-card glass-card-hover group relative overflow-hidden p-7"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blood-500/10 blur-3xl transition group-hover:bg-blood-500/30" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <Icon className="h-5 w-5 text-blood-400" />
                </div>
                <h3 className="relative mt-5 font-display text-2xl uppercase tracking-wide text-white">
                  {feature.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/65">
                  {feature.description}
                </p>
                <span className="relative mt-6 block h-px w-12 bg-blood-500 transition-all duration-500 group-hover:w-24" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
