"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { GALLERY } from "@/lib/data";

export function Showcase() {
  const items = GALLERY.slice(0, 6);
  return (
    <Section id="showcase">
      <div className="container-x">
        <SectionHeader
          eyebrow="The Floor"
          title={
            <>
              Step inside Sheikhpura&apos;s most{" "}
              <span className="text-gradient-blood">cinematic</span> gym.
            </>
          }
          description="Cinematic lighting. Imported equipment. Spotless hygiene. A space designed to make every workout feel like a movie."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {items.map((g, i) => (
            <motion.div
              key={g.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
              className={
                i === 0 || i === 4
                  ? "relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-2xl border border-white/10"
                  : "relative aspect-square overflow-hidden rounded-2xl border border-white/10"
              }
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur">
                {g.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
