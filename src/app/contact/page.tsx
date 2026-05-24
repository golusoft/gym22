import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · Visit Sheikhpura's #1 Premium Gym",
  description:
    "Visit, call, WhatsApp or book a free trial at Fitness First Gym, near Shyama Sarobar Park, Sheikhpura, Bihar.",
};

export default function ContactPage() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SITE.address
  )}`;
  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Hi Fitness First Gym! I'd like to know more."
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title={
          <>
            Walk in. Try us.{" "}
            <span className="text-gradient-blood">Decide for yourself</span>.
          </>
        }
        description="One visit is all it takes. Drop in, talk to a coach, tour the floor, and feel the energy."
        bg="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2400&q=80"
      />

      <Section className="!pt-10">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="glass-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blood-400">
                  Visit Us
                </p>
                <ul className="mt-5 space-y-5 text-sm">
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      <MapPin className="h-4 w-4 text-blood-400" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                        Address
                      </p>
                      <p className="mt-1 text-white/85">{SITE.address}</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      <Phone className="h-4 w-4 text-blood-400" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                        Call us
                      </p>
                      <a
                        href={`tel:${SITE.phoneRaw}`}
                        className="mt-1 block font-display text-2xl tracking-wide text-white transition hover:text-blood-400"
                      >
                        {SITE.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      <Clock className="h-4 w-4 text-blood-400" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                        Hours
                      </p>
                      <p className="mt-1 text-white/85">
                        Mon - Sat &nbsp;·&nbsp; {SITE.hours.weekdays}
                      </p>
                      <p className="text-white/85">
                        Sunday &nbsp;·&nbsp; {SITE.hours.weekend}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost !text-[11px]"
                  >
                    <Compass className="h-4 w-4" /> Directions
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blood-gradient">
                    <Sparkles className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                      This Week Only
                    </p>
                    <p className="mt-0.5 font-display text-xl uppercase text-white">
                      ₹0 Joining + Free Trial
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-white/70">
                  We accept just 25 new members this month. Reserve your slot
                  before timers run out.
                </p>
                <Link href="/membership" className="btn-primary mt-5 w-full justify-center">
                  See plans
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Map */}
      <Section className="!pt-0">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <iframe
                title="Fitness First Gym Map"
                src={SITE.mapEmbed}
                width="100%"
                height="450"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, filter: "grayscale(0.4) contrast(1.1) brightness(0.9)" }}
              />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
