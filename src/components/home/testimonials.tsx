"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-ink-900/40">
      <div className="container-x">
        <SectionHeader
          eyebrow="Real People · Real Results"
          title={
            <>
              The voices of our{" "}
              <span className="text-gradient-blood">community</span>.
            </>
          }
          description="174+ five-star reviews on Google. Hundreds of life-changing stories. Here are a few that speak for the rest."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05 }}
              className="glass-card glass-card-hover group relative flex h-full flex-col p-6"
            >
              <Quote className="h-8 w-8 text-blood-500/40 transition group-hover:text-blood-400/80" />
              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-neon-gold text-neon-gold"
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-white/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                <div className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-white/10">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/55">{t.role}</p>
                </div>
                <span className="ml-auto rounded-full border border-blood-500/30 bg-blood-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blood-300">
                  {t.result}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
