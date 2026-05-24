import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { BeforeAfter } from "@/components/transformations/before-after";
import { TRANSFORMATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Transformations · Real Members. Real Results.",
  description:
    "Real before/after transformations from members of Fitness First Gym, Sheikhpura. Weight loss, muscle gain, postpartum, and complete body recompositions.",
};

const motivationalQuotes = [
  "Discipline beats motivation. Always.",
  "Your body hears everything your mind says.",
  "The hardest rep is the one before the comeback.",
];

export default function TransformationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Real People · Real Results"
        title={
          <>
            Transformations that{" "}
            <span className="text-gradient-blood">change</span> entire lives.
          </>
        }
        description="Every photo here belongs to a real Sheikhpura First member. Every story is unedited. Every result was earned in our studio."
        bg="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Stats */}
      <Section className="!py-14 bg-ink-900/40">
        <div className="container-x grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            { v: 1200, s: "+", l: "Total Transformations" },
            { v: 18, s: " kg", l: "Avg. Weight Lost" },
            { v: 9, s: " kg", l: "Avg. Muscle Gained" },
            { v: 92, s: "%", l: "Goal Achievement" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.05}>
              <div className="glass-card p-6 text-center">
                <p className="font-display text-5xl text-white">
                  <Counter value={s.v} />
                  <span className="text-blood-400">{s.s}</span>
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/55">
                  {s.l}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured before/after sliders */}
      <Section>
        <div className="container-x">
          <SectionHeader
            eyebrow="Drag To Reveal"
            title={
              <>
                Before. After.{" "}
                <span className="text-gradient-blood">Unedited</span>.
              </>
            }
            description="Drag the slider on each transformation to see the journey for yourself."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {TRANSFORMATIONS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <article className="glass-card glass-card-hover overflow-hidden">
                  <BeforeAfter before={t.before} after={t.after} alt={t.name} />
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-display text-2xl uppercase tracking-wide text-white">
                          {t.name}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/55">
                          {t.goal} · {t.duration}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-blood-500/40 bg-blood-500/10 px-3 py-1.5 text-xs font-bold text-blood-300">
                        <Flame className="h-3.5 w-3.5" /> {t.loss}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">
                      {t.story}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Motivational strip */}
      <Section className="bg-ink-900/40">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-3">
            {motivationalQuotes.map((q, i) => (
              <Reveal key={q} delay={i * 0.06}>
                <div className="glass-card relative h-full overflow-hidden p-8">
                  <Quote className="h-8 w-8 text-blood-500/40" />
                  <p className="mt-4 font-display text-2xl uppercase leading-tight text-white sm:text-3xl">
                    {q}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="container-x">
          <div className="glass-card relative overflow-hidden p-10 text-center sm:p-14">
            <div className="absolute inset-0 -z-10 bg-radial-glow opacity-60" />
            <span className="eyebrow">Your Turn</span>
            <h2 className="mt-5 font-display text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
              The next transformation on this page{" "}
              <span className="text-gradient-blood">could be yours</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/70">
              Free trial. No commitment. Walk in, train, decide.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Book Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/membership" className="btn-ghost">
                See plans
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
