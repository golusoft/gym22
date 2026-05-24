"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Dumbbell } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-ink-950/70 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blood-gradient ring-1 ring-white/20">
              <Dumbbell className="h-5 w-5 text-white" />
              <span className="absolute inset-0 rounded-xl ring-1 ring-blood-400/40 group-hover:animate-glow-pulse" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-xl tracking-[0.2em] text-white">
                FITNESS FIRST
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/50">
                Sheikhpura · Premium
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition",
                    active
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md transition hover:border-blood-500/40 hover:text-white md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE.phone}
            </a>
            <Link href="/membership" className="btn-primary hidden md:inline-flex">
              Join Now
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white backdrop-blur-md lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="absolute inset-y-0 right-0 w-[88%] max-w-sm border-l border-white/10 bg-ink-900 p-6"
            >
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blood-gradient">
                    <Dumbbell className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-display text-lg tracking-[0.2em] text-white">
                    FITNESS FIRST
                  </span>
                </Link>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "group flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-base font-medium transition",
                        pathname === link.href
                          ? "border-white/10 bg-white/[0.04] text-white"
                          : "text-white/70 hover:border-white/10 hover:bg-white/[0.03] hover:text-white"
                      )}
                    >
                      {link.label}
                      <span className="text-blood-400 opacity-0 transition group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <Link href="/membership" className="btn-primary w-full">
                  Join Now
                </Link>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="btn-ghost w-full"
                >
                  <Phone className="h-4 w-4" /> Call {SITE.phone}
                </a>
              </div>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Visit Us
                </p>
                <p className="mt-2 text-sm text-white/80">{SITE.address}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
