"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Crown } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { PLANS } from "@/lib/data";
import { formatINR, cn } from "@/lib/utils";

export function PlansPreview() {
  const plans = PLANS.slice(0, 4);

  return (
    <Section id="plans">
      <div className="container-x">
        <SectionHeader
          eyebrow="Membership Plans"
          title={
            <>
              Premium plans engineered for{" "}
              <span className="text-gradient-blood">real results</span>.
            </>
          }
          description="Pricing transparent enough to trust, packed with enough value to blush. No joining fee. No hidden costs. Cancel anytime."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07 }}
              className={cn(
                "glass-card glass-card-hover relative overflow-hidden p-7",
                plan.popular &&
                  "border-blood-500/40 ring-1 ring-blood-500/30"
              )}
            >
              {plan.popular && (
                <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-blood-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                  <Crown className="h-3 w-3" />
                  Most Popular
                </div>
              )}
              {!plan.popular && plan.badge && (
                <div className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                  {plan.badge}
                </div>
              )}
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                {plan.name}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-5xl text-white">
                  {formatINR(plan.price)}
                </span>
              </div>
              <p className="text-xs text-white/50">
                {plan.period}{" "}
                {plan.oldPrice && (
                  <span className="ml-2 line-through">
                    {formatINR(plan.oldPrice)}
                  </span>
                )}
              </p>
              {plan.emi && (
                <p className="mt-2 text-xs text-blood-400">{plan.emi}</p>
              )}
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-white/75">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/membership"
                className={cn(
                  "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all",
                  plan.popular
                    ? "bg-blood-gradient text-white shadow-[0_14px_30px_-10px_rgba(255,31,63,0.55)] hover:shadow-[0_20px_40px_-10px_rgba(255,31,63,0.7)]"
                    : "border border-white/15 bg-white/[0.03] text-white hover:border-blood-500/40 hover:bg-blood-500/10"
                )}
              >
                {plan.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-white/70 transition hover:text-white"
          >
            Compare all plans <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
