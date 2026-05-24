import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Mountain,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us · Sheikhpura's Premium Fitness Brand",
  description:
    "The story, mission and philosophy behind Fitness First Gym - Sheikhpura's most premium unisex fitness destination.",
};

const philosophy = [
  {
    icon: Target,
    title: "Performance First",
    body: "Every program is engineered around evidence-based training science — periodization, progressive overload, recovery cycles.",
  },
  {
    icon: Heart,
    title: "Body & Mind",
    body: "Strength is built in the gym, but maintained in your mindset. We coach both — every single session.",
  },
  {
    icon: Users,
    title: "Community Over Crowd",
    body: "We cap monthly intake to keep the floor uncrowded, the coaching personal, and the energy unmatched.",
  },
  {
    icon: Mountain,
    title: "Discipline Over Motivation",
    body: "Motivation is fleeting. Discipline is forever. Our system is built to make showing up feel inevitable.",
  },
];

const milestones = [
  { year: "2019", title: "Founded with one vision", body: "Bring world-class fitness to Sheikhpura — without compromise." },
  { year: "2021", title: "100+ transformations", body: "Crossed our first major member milestone." },
  { year: "2023", title: "Imported equipment upgrade", body: "Re-engineered the floor with commercial-grade machines." },
  { year: "2024", title: "Bihar's #1 Premium Unisex Gym", body: "Recognized for hygiene, coaching and member experience." },
  { year: "2026", title: "1,200+ lives transformed", body: "And we're just warming up." },
];

const facilities = [
  "1,000+ sq ft of strength floor",
  "Imported commercial cardio fleet",
  "Dedicated women's training zone",
  "Body composition lab",
  "Air-conditioned interiors",
  "Hot showers · steam · sauna",
  "Premium changing & locker rooms",
  "Free Wi-Fi & member lounge",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fitness First Gym"
        title={
          <>
            We are Sheikhpura&apos;s answer to{" "}
            <span className="text-gradient-blood">world-class fitness</span>.
          </>
        }
        description={SITE.description}
        bg="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Founder story */}
      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=80"
                alt="Founder of Fitness First Gym"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/60 p-5 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.3em] text-blood-400">
                  Founder
                </p>
                <p className="mt-1 font-display text-2xl text-white">
                  The Fitness First Story
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Born in Sheikhpura. Trained globally. Built for India.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our Founder Story</span>
            <h2 className="mt-5 font-display text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
              We didn&apos;t set out to build a gym. We set out to build{" "}
              <span className="text-gradient-blood">champions</span>.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/70">
              <p>
                In 2019, we asked a simple question: why should someone in
                Sheikhpura settle for less than someone in Mumbai or Delhi?
              </p>
              <p>
                That question became a mission. We imported commercial-grade
                machines, recruited certified coaches with 10+ years of
                experience, designed a hygiene protocol matching international
                clubs, and obsessed over every detail — from the music to the
                lighting to the air quality.
              </p>
              <p>
                Today, 1,200+ members and 174+ five-star reviews later, we
                proudly stand as Bihar&apos;s most premium unisex fitness
                destination. But our real legacy is in the bodies we&apos;ve
                rebuilt and the lives we&apos;ve upgraded.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/membership" className="btn-primary">
                Join the family <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Visit our floor
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-ink-900/40">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blood-gradient">
                  <Sparkles className="h-5 w-5 text-white" />
                </span>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  Our Mission
                </p>
              </div>
              <h3 className="mt-5 font-display text-3xl uppercase leading-tight text-white sm:text-4xl">
                Make world-class fitness accessible to{" "}
                <span className="text-gradient-blood">every person in Bihar</span>.
              </h3>
              <p className="mt-4 text-base text-white/70">
                Through certified coaching, premium equipment, and a culture
                that celebrates discipline — we exist to help every member
                build a stronger body, sharper mind, and richer life.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-card p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]">
                  <Trophy className="h-5 w-5 text-neon-gold" />
                </span>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  Our Vision
                </p>
              </div>
              <h3 className="mt-5 font-display text-3xl uppercase leading-tight text-white sm:text-4xl">
                Be India&apos;s most loved Tier-2 fitness brand by{" "}
                <span className="text-gradient-blood">2030</span>.
              </h3>
              <p className="mt-4 text-base text-white/70">
                We&apos;re building the playbook for what premium fitness can
                look like outside the metros — with the experience, results and
                pricing that locals actually deserve.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Philosophy */}
      <Section>
        <div className="container-x">
          <SectionHeader
            eyebrow="Fitness Philosophy"
            title={
              <>
                Four pillars that shape every{" "}
                <span className="text-gradient-blood">workout</span> here.
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="glass-card glass-card-hover h-full p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-blood-400" />
                    </div>
                    <h4 className="mt-5 font-display text-2xl uppercase tracking-wide text-white">
                      {p.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Milestones */}
      <Section className="bg-ink-900/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our Journey"
            title={
              <>
                Six years of building{" "}
                <span className="text-gradient-blood">Bihar&apos;s fittest</span>.
              </>
            }
          />
          <div className="relative mt-14">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-blood-500/40 to-transparent md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <Reveal
                  key={m.year}
                  delay={i * 0.05}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                    i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="md:text-right">
                    <span className="font-display text-6xl text-gradient-blood">
                      {m.year}
                    </span>
                  </div>
                  <div className="glass-card p-6">
                    <p className="font-display text-2xl uppercase tracking-wide text-white">
                      {m.title}
                    </p>
                    <p className="mt-2 text-sm text-white/65">{m.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Facilities */}
      <Section>
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Premium Facilities</span>
            <h2 className="mt-5 font-display text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
              Every square foot designed to{" "}
              <span className="text-gradient-blood">elevate</span> you.
            </h2>
            <p className="mt-5 text-base text-white/70">
              From our cardio studio&apos;s cinematic lighting to our strength
              floor&apos;s commercial-grade racks — every inch of our space
              exists to help you train better, recover faster, and feel
              elite.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {facilities.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blood-400" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2000&q=80"
                  alt="Studio floor"
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80"
                  alt="Lounge area"
                  fill
                  sizes="(min-width:1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1581122584612-713f89daa8eb?auto=format&fit=crop&w=1200&q=80"
                  alt="Strength floor"
                  fill
                  sizes="(min-width:1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Achievements */}
      <Section className="bg-ink-900/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="By The Numbers"
            title={
              <>
                The proof is in the{" "}
                <span className="text-gradient-blood">community</span>.
              </>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { v: 1200, s: "+", l: "Members trained" },
              { v: 174, s: "+", l: "5-star reviews" },
              { v: 12, s: "+", l: "Elite trainers" },
              { v: 4.7, s: "★", l: "Google rating" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.05}>
                <div className="glass-card glass-card-hover p-7 text-center">
                  <p className="font-display text-6xl text-white">
                    <Counter value={s.v} decimals={s.v < 10 ? 1 : 0} />
                    <span className="text-blood-400">{s.s}</span>
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/55">
                    {s.l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
