"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { TRANSFORMATIONS } from "@/lib/data";

export function TransformationsPreview() {
  return (
    <Section id="transformations">
      <div className="container-x">
        <SectionHeader
          eyebrow="Transformation Stories"
          title={
            <>
              From who they{" "}
              <span className="text-gradient-blood">were</span> to who they
              became.
            </>
          }
          description="Every photo here belongs to a real Sheikhpura First member. Real timelines. Real discipline. Real results."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRANSFORMATIONS.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06 }}
              className="glass-card glass-card-hover group relative overflow-hidden"
            >
              <div className="grid grid-cols-2">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={t.before}
                    alt={`${t.name} before`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover grayscale transition duration-700 group-hover:grayscale-0"
                  />
                  <div className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                    Before
                  </div>
                </div>
                <div className="relative aspect-[3/4]">
                  <Image
                    src={t.after}
                    alt={`${t.name} after`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute right-2 top-2 rounded-full bg-blood-gradient px-2 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                    After
                  </div>
                </div>
              </div>
              <div className="border-t border-white/5 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blood-400">
                    <Flame className="h-3.5 w-3.5" /> {t.loss}
                  </span>
                </div>
                <p className="mt-1 text-xs text-white/55">
                  {t.goal} · {t.duration}
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-white/65">
                  {t.story}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/transformations"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-white/70 transition hover:text-white"
          >
            See all transformations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
