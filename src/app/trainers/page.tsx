import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Instagram, Sparkles, Trophy, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { TRAINERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Elite Trainers · Certified Coaches in Sheikhpura",
  description:
    "Meet the certified, world-class fitness coaches engineering transformations at Fitness First Gym, Sheikhpura.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet The Coaches"
        title={
          <>
            The minds behind every{" "}
            <span className="text-gradient-blood">transformation</span>.
          </>
        }
        description="A handpicked team of certified strength, fat-loss, mobility and women's fitness coaches with combined 40+ years of experience."
        bg="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=80"
      />

      <Section>
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {TRAINERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <article className="glass-card glass-card-hover group relative overflow-hidden">
                  <div className="grid gap-0 sm:grid-cols-5">
                    <div className="relative aspect-[4/5] sm:col-span-2">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        sizes="(min-width:1024px) 25vw, 50vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3 rounded-full bg-blood-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                        {t.experience}
                      </div>
                    </div>
                    <div className="p-6 sm:col-span-3 sm:p-7">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-blood-400">
                        {t.role}
                      </p>
                      <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-white">
                        {t.name}
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {t.specialties.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/75"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 space-y-2 text-xs text-white/65">
                        <div className="flex items-center gap-2">
                          <Award className="h-3.5 w-3.5 text-neon-gold" />
                          {t.certifications.join(" · ")}
                        </div>
                        <div className="flex items-center gap-2">
                          <Trophy className="h-3.5 w-3.5 text-blood-400" />
                          {t.results}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-5">
                        <div className="flex items-center gap-2">
                          <a
                            href={t.socials.instagram}
                            aria-label="Instagram"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/70 transition hover:border-blood-500/40 hover:text-white"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <Link
                          href="/contact"
                          className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
                        >
                          Train with {t.name.split(" ")[0]} →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Why our coaches */}
      <Section className="bg-ink-900/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="Coach Standards"
            title={
              <>
                Every coach here passes a{" "}
                <span className="text-gradient-blood">3-stage filter</span>.
              </>
            }
            description="We don't hire trainers. We recruit transformation engineers."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Award,
                title: "International Certifications",
                body: "ACE, NASM, ISSA, IFBB, RYT — globally recognized credentials only.",
              },
              {
                icon: Users,
                title: "Minimum 8 Years",
                body: "Every trainer has trained hundreds of real clients before joining us.",
              },
              {
                icon: Sparkles,
                title: "Continuous Learning",
                body: "Quarterly upskilling on the latest training science and recovery methods.",
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={i * 0.06}>
                  <div className="glass-card glass-card-hover h-full p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-blood-400" />
                    </div>
                    <h4 className="mt-5 font-display text-2xl uppercase tracking-wide text-white">
                      {c.title}
                    </h4>
                    <p className="mt-3 text-sm text-white/65">{c.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
