"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950" />
        <div className="absolute inset-0 bg-radial-glow" />
      </div>

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card relative mx-auto max-w-5xl overflow-hidden p-10 sm:p-14"
        >
          <span className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blood-500/40 via-transparent to-blood-500/40 opacity-50" />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">Limited time · January Cohort</span>
              <h3 className="mt-5 font-display text-4xl uppercase leading-[1.05] text-white sm:text-5xl">
                Your strongest year{" "}
                <span className="text-gradient-blood">starts today</span>.
              </h3>
              <p className="mt-4 text-base text-white/70">
                Book a free trial this week and lock in your founder pricing
                forever. We only accept 25 new members per month — to keep the
                experience premium.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Claim Free Trial <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Pill label="Founder Pricing" value="Locked Forever" />
                <Pill label="Joining Fee" value="₹0" />
                <Pill label="Free Trial" value="1 Day · No Card" />
                <Pill label="Cancel Anytime" value="Hassle Free" />
              </div>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                    Talk to a coach now
                  </p>
                  <p className="mt-1 font-display text-2xl tracking-wide text-white">
                    {SITE.phone}
                  </p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blood-gradient">
                  <Phone className="h-5 w-5 text-white" />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
