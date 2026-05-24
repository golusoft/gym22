"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Target } from "lucide-react";
import { ToolShell } from "./bmi-calculator";

const goals = [
  {
    id: "fatloss",
    title: "Lose Fat",
    sub: "Cut weight, boost energy",
    plan: "Half-Yearly + Diet Plan",
    weeks: "12-24 weeks",
    img: "🔥",
  },
  {
    id: "muscle",
    title: "Build Muscle",
    sub: "Gain lean mass · sculpt physique",
    plan: "Yearly Elite + PT",
    weeks: "16-32 weeks",
    img: "💪",
  },
  {
    id: "strength",
    title: "Get Stronger",
    sub: "Set new PRs · powerlifting",
    plan: "Personal Training",
    weeks: "12-20 weeks",
    img: "🏋️",
  },
  {
    id: "general",
    title: "Stay Healthy",
    sub: "Energy, mobility, longevity",
    plan: "Quarterly",
    weeks: "Ongoing",
    img: "✨",
  },
];

export function GoalSelector() {
  const [picked, setPicked] = useState<string | null>(null);
  const active = goals.find((g) => g.id === picked);

  return (
    <ToolShell
      title="Fitness Goal Selector"
      eyebrow="Pick Your Outcome"
      icon={<Target className="h-4 w-4 text-blood-400" />}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((g) => {
          const isActive = picked === g.id;
          return (
            <button
              key={g.id}
              onClick={() => setPicked(g.id)}
              className={`group relative h-full rounded-2xl border p-5 text-left transition ${
                isActive
                  ? "border-blood-500/60 bg-blood-500/10 ring-1 ring-blood-500/40"
                  : "border-white/10 bg-white/[0.02] hover:border-blood-500/30"
              }`}
            >
              <div className="text-3xl">{g.img}</div>
              <p className="mt-3 font-display text-xl uppercase tracking-wide text-white">
                {g.title}
              </p>
              <p className="mt-1 text-xs text-white/60">{g.sub}</p>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-6 rounded-2xl border border-blood-500/30 bg-blood-500/10 p-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-blood-300">
              Recommended Plan
            </p>
            <p className="mt-1 font-display text-2xl uppercase tracking-wide text-white">
              {active.plan}
            </p>
            <p className="mt-1 text-xs text-white/65">
              Suggested timeline · {active.weeks}
            </p>
          </div>
          <Link
            href="/membership"
            className="btn-primary mt-4 sm:mt-0"
          >
            See Plan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </ToolShell>
  );
}
