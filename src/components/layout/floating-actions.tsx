"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingActions() {
  const message = encodeURIComponent(
    "Hi Fitness First Gym! I want to know more about your membership."
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        href={`https://wa.me/${SITE.whatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl"
        style={{
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
        }}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 blur-xl group-hover:blur-2xl transition" />
        <MessageCircle className="relative h-6 w-6" />
        <span className="absolute -inset-1 rounded-full ring-2 ring-[#25D366]/40 animate-glow-pulse" />
      </motion.a>
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7 }}
        href={`tel:${SITE.phoneRaw}`}
        aria-label="Call now"
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl bg-blood-gradient"
      >
        <span className="absolute inset-0 rounded-full bg-blood-500/40 blur-xl group-hover:blur-2xl transition" />
        <Phone className="relative h-6 w-6" />
      </motion.a>
    </div>
  );
}
