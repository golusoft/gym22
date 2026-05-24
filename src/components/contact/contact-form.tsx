"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";

const goals = ["Fat Loss", "Muscle Gain", "General Fitness", "Strength", "Personal Training"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    name: "",
    phone: "",
    goal: goals[0],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Fitness First Gym!\n\nName: ${data.name}\nPhone: ${data.phone}\nGoal: ${data.goal}\n\n${data.message || "I'd like to book a free trial."}`
    );
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-7 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blood-400">
        Free Trial Booking
      </p>
      <h3 className="mt-3 font-display text-3xl uppercase leading-tight text-white sm:text-4xl">
        Reserve your <span className="text-gradient-blood">free trial</span>.
      </h3>
      <p className="mt-3 text-sm text-white/65">
        Fill the form. We&apos;ll WhatsApp you a slot in under 5 minutes.
      </p>

      <div className="mt-6 space-y-4">
        <Field
          label="Full Name"
          value={data.name}
          onChange={(v) => setData({ ...data, name: v })}
          placeholder="Your name"
          required
        />
        <Field
          label="Phone Number"
          value={data.phone}
          onChange={(v) => setData({ ...data, phone: v })}
          placeholder="+91"
          type="tel"
          required
        />

        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
            Your Goal
          </label>
          <div className="flex flex-wrap gap-2">
            {goals.map((g) => (
              <button
                type="button"
                key={g}
                onClick={() => setData({ ...data, goal: g })}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                  data.goal === g
                    ? "border-transparent bg-blood-gradient text-white"
                    : "border-white/10 bg-white/[0.03] text-white/70 hover:border-blood-500/30"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
            Anything we should know? (optional)
          </label>
          <textarea
            value={data.message}
            onChange={(e) => setData({ ...data, message: e.target.value })}
            rows={4}
            placeholder="Tell us about your fitness journey..."
            className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-blood-500/40 focus:ring-1 focus:ring-blood-500/30"
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn-primary mt-6 w-full justify-center"
      >
        {submitted ? (
          <>
            <CheckCircle2 className="h-4 w-4" /> Sent · Check WhatsApp
          </>
        ) : (
          <>
            Book Free Trial <Send className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="mt-4 text-center text-[11px] text-white/45">
        We respect your privacy. Zero spam. Just transformation.
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-blood-500/40 focus:ring-1 focus:ring-blood-500/30"
      />
    </div>
  );
}
