import Link from "next/link";
import { Dumbbell, Instagram, Facebook, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950">
      <div className="absolute inset-0 bg-radial-glow opacity-50" />
      <div className="container-x relative py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blood-gradient ring-1 ring-white/20">
                <Dumbbell className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-display text-2xl tracking-[0.18em] text-white">
                  FITNESS FIRST
                </p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                  Sheikhpura · Bihar
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
              Sheikhpura&apos;s most premium unisex fitness destination. Where
              ambitious people transform their bodies, sharpen their minds and
              upgrade their entire lives.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.socials.instagram}
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-blood-500/40 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.socials.facebook}
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-blood-500/40 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE.socials.youtube}
                aria-label="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-blood-500/40 hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/70 transition hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
              Visit
            </p>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="transition hover:text-white"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-blood-400" />
                <span>
                  Mon–Sat: {SITE.hours.weekdays}
                  <br />
                  Sun: {SITE.hours.weekend}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
              Begin Your Transformation
            </p>
            <p className="mt-4 text-sm text-white/70">
              Limited free trials open this week. Book yours in less than 30
              seconds.
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-5 w-full justify-center"
            >
              Book Free Trial
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=Hi%20Fitness%20First%20Gym!%20I%20want%20to%20join.`}
              className="btn-ghost mt-3 w-full justify-center"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="premium-divider mt-16" />
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Crafted with
            discipline.
          </p>
          <p>Forging champions in Sheikhpura since day one.</p>
        </div>
      </div>
    </footer>
  );
}
