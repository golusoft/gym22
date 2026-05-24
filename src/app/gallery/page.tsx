"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { GALLERY, type GalleryItem } from "@/lib/data";

const FILTERS = ["All", "Strength", "Cardio", "Studio", "Community", "Ambience"] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items =
    filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Step inside the{" "}
            <span className="text-gradient-blood">cinema</span> we call a gym.
          </>
        }
        description="Cinematic angles. Premium lighting. Imported equipment. This is what 1,200+ members walk into every single day."
        bg="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=2400&q=80"
      />

      <Section className="!pt-10">
        <div className="container-x">
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                  filter === f
                    ? "border-transparent bg-blood-gradient text-white shadow-[0_10px_25px_-12px_rgba(255,31,63,0.6)]"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-blood-500/30 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence>
              {items.map((g, i) => (
                <motion.button
                  layout
                  key={g.src}
                  onClick={() => setActive(g)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.03 }}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 ${
                    i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                    {g.category}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-14 flex justify-center">
            <Link href="/contact" className="btn-primary">
              Visit Our Floor <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
                {active.category}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
