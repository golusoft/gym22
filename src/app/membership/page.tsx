import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Crown, Shield, Sparkles, Star, X } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Faq } from "@/components/home/faq";
import { PLANS } from "@/lib/data";
import { SITE } from "@/lib/site";
import { cn, formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Membership Plans · Premium Pricing",
  description:
    "Transparent, flexible and affordable premium gym memberships. Choose monthly, quarterly, half-yearly, yearly elite or personal training plans.",
};

const comparison = [
  { f: "Full gym access", monthly: true, quarterly: true, half: true, yearly: true },
  { f: "Locker & shower", monthly: true, quarterly: true, half: true, yearly: true },
  { f: "Diet consultation", monthly: "Basic", quarterly: "Custom", half: "Custom", yearly: "Premium" },
  { f: "Personal training", monthly: false, quarterly: "1 session", half: "4 sessions", yearly: "12 sessions" },
  { f: "Body composition", monthly: "1x", quarterly: "1x", half: "Monthly", yearly: "Quarterly" },
  { f: "Welcome kit", monthly: false, quarterly: false, half: true, yearly: "Premium" },
  { f: "Sauna · Steam", monthly: false, quarterly: false, half: true, yearly: true },
  { f: "Guest passes", monthly: false, quarterly: false, half: false, yearly: "4/year" },
  { f: "Member events", monthly: false, quarterly: false, half: true, yearly: true },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership Plans"
        title={
          <>
            Premium pricing.{" "}
            <span className="text-gradient-blood">Zero compromises</span>.
          </>
        }
        description="Flexible plans engineered for every fitness goal. No joining fee. No hidden costs. Cancel anytime."
        bg="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Trust strip */}
      <section className="border-y border-white/10 bg-ink-950/60 backdrop-blur">
        <div className="container-x grid gap-6 py-6 md:grid-cols-4">
          {[
            { icon: Shield, label: "100% Free Trial" },
            { icon: Star, label: "4.7★ on Google · 174+ reviews" },
            { icon: Crown, label: "1,200+ active members" },
            { icon: Sparkles, label: "Cancel anytime · No lock-in" },
          ].map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3 text-sm text-white/75"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                  <Icon className="h-4 w-4 text-blood-400" />
                </span>
                {b.label}
              </div>
            );
          })}
        </div>
      </section>

      {/* Plans */}
      <Section>
        <div className="container-x">
          <SectionHeader
            eyebrow="Choose Your Plan"
            title={
              <>
                Lock in <span className="text-gradient-blood">founder pricing</span>{" "}
                this week.
              </>
            }
            description="Prices increase next quarter. Today's rate is locked forever for new members joining now."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 0.05}>
                <div
                  className={cn(
                    "glass-card glass-card-hover relative h-full overflow-hidden p-6",
                    plan.popular &&
                      "border-blood-500/40 ring-1 ring-blood-500/30"
                  )}
                >
                  {plan.popular && (
                    <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-blood-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                      <Crown className="h-3 w-3" />
                      Most Popular
                    </div>
                  )}
                  {!plan.popular && plan.badge && (
                    <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                      {plan.badge}
                    </div>
                  )}
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                    {plan.name}
                  </p>
                  <div className="mt-3">
                    <span className="font-display text-5xl text-white">
                      {formatINR(plan.price)}
                    </span>
                    <p className="mt-1 text-xs text-white/50">
                      {plan.period}{" "}
                      {plan.oldPrice && (
                        <span className="ml-1 line-through">
                          {formatINR(plan.oldPrice)}
                        </span>
                      )}
                    </p>
                    {plan.emi && (
                      <p className="mt-1 text-xs text-blood-400">{plan.emi}</p>
                    )}
                  </div>
                  <ul className="mt-6 space-y-2.5 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2 text-white/75">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={cn(
                      "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all",
                      plan.popular
                        ? "bg-blood-gradient text-white shadow-[0_14px_30px_-10px_rgba(255,31,63,0.55)]"
                        : "border border-white/15 bg-white/[0.03] text-white hover:border-blood-500/40 hover:bg-blood-500/10"
                    )}
                  >
                    {plan.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Comparison */}
      <Section className="bg-ink-900/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="Compare Plans"
            title={
              <>
                A clear look at{" "}
                <span className="text-gradient-blood">what you get</span>.
              </>
            }
          />
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="min-w-[720px] w-full text-left text-sm">
                <thead className="bg-white/[0.04]">
                  <tr>
                    <th className="p-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                      Feature
                    </th>
                    {["Monthly", "Quarterly", "Half-Yearly", "Yearly Elite"].map((h) => (
                      <th
                        key={h}
                        className="p-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-white/60"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr
                      key={row.f}
                      className={cn(
                        "border-t border-white/5",
                        i % 2 === 1 && "bg-white/[0.015]"
                      )}
                    >
                      <td className="p-5 font-medium text-white/85">{row.f}</td>
                      {(["monthly", "quarterly", "half", "yearly"] as const).map(
                        (k) => {
                          const v = row[k];
                          return (
                            <td key={k} className="p-5 text-center text-white/75">
                              {v === true ? (
                                <Check className="mx-auto h-4 w-4 text-blood-400" />
                              ) : v === false ? (
                                <X className="mx-auto h-4 w-4 text-white/25" />
                              ) : (
                                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/85">
                                  {v}
                                </span>
                              )}
                            </td>
                          );
                        }
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* Guarantee */}
      <Section>
        <div className="container-x">
          <div className="glass-card relative overflow-hidden p-10 sm:p-14">
            <div className="absolute inset-0 -z-10 bg-radial-glow opacity-50" />
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="eyebrow">Our Promise</span>
                <h2 className="mt-5 font-display text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
                  7-day satisfaction{" "}
                  <span className="text-gradient-blood">guarantee</span>.
                </h2>
                <p className="mt-5 text-base text-white/70">
                  If you don&apos;t feel the difference in your first 7 days, we&apos;ll
                  refund your fee — no questions asked. We&apos;re that confident
                  in our experience.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="btn-primary"
                  >
                    Call to enroll
                  </a>
                  <Link href="/contact" className="btn-ghost">
                    Visit gym first
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["No joining fee", "₹0"],
                  ["Free trial day", "1 Day"],
                  ["Refund window", "7 Days"],
                  ["Lock-in period", "None"],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                  >
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                      {l}
                    </p>
                    <p className="mt-2 font-display text-3xl text-white">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Faq />
    </>
  );
}
