"use client";

import { useState } from "react";
import { Dumbbell } from "lucide-react";
import { ToolShell } from "./bmi-calculator";

const goals = ["Fat Loss", "Muscle Gain", "Strength", "General Fitness"] as const;
const splits: Record<(typeof goals)[number], { day: string; focus: string; sample: string }[]> = {
  "Fat Loss": [
    { day: "Mon", focus: "Strength + HIIT", sample: "Squat 4x8 · DB Press 4x10 · 15 min HIIT" },
    { day: "Tue", focus: "Active Recovery", sample: "Walk 40 min + Mobility 15 min" },
    { day: "Wed", focus: "Push + Cardio", sample: "Bench 4x6 · OHP 3x10 · Row 12 min" },
    { day: "Thu", focus: "Lower + Core", sample: "Deadlift 4x5 · Lunges 3x12 · Plank 3x60s" },
    { day: "Fri", focus: "Pull + HIIT", sample: "Lat Pulldown 4x10 · Rows 4x10 · Bike 12 min" },
    { day: "Sat", focus: "Full Body Burn", sample: "Circuit · 40 min · 5 stations" },
    { day: "Sun", focus: "Rest", sample: "Walk + stretch · sleep priority" },
  ],
  "Muscle Gain": [
    { day: "Mon", focus: "Push (Chest/Shoulders/Tri)", sample: "Bench · Incline · OHP · Tricep Push" },
    { day: "Tue", focus: "Pull (Back/Bi)", sample: "Deadlift · Pull-up · Row · Curl" },
    { day: "Wed", focus: "Legs", sample: "Squat · RDL · Lunge · Calf Raise" },
    { day: "Thu", focus: "Push", sample: "DB Bench · Lat Raise · Skull Crusher" },
    { day: "Fri", focus: "Pull", sample: "Rack Pull · Chin-Up · Face Pull" },
    { day: "Sat", focus: "Legs + Core", sample: "Front Squat · Leg Press · Hanging Leg" },
    { day: "Sun", focus: "Rest", sample: "Active mobility · Foam roll" },
  ],
  Strength: [
    { day: "Mon", focus: "Squat Day", sample: "Squat 5x5 · Pause Squat · Leg Press" },
    { day: "Tue", focus: "Bench Day", sample: "Bench 5x5 · Close Grip · Rows" },
    { day: "Wed", focus: "Recovery", sample: "Mobility · Sled push · Sauna" },
    { day: "Thu", focus: "Deadlift Day", sample: "Deadlift 5x3 · RDL · Pull-Up" },
    { day: "Fri", focus: "OHP Day", sample: "OHP 5x5 · Lat Raise · Triceps" },
    { day: "Sat", focus: "Accessories", sample: "Strongman + Conditioning" },
    { day: "Sun", focus: "Rest", sample: "Walk · sleep · meal prep" },
  ],
  "General Fitness": [
    { day: "Mon", focus: "Strength A", sample: "Full body · 6 lifts · 45 min" },
    { day: "Tue", focus: "Cardio", sample: "Treadmill or cycle · 35 min" },
    { day: "Wed", focus: "Strength B", sample: "Full body · 6 lifts · 45 min" },
    { day: "Thu", focus: "Yoga / Mobility", sample: "Coach Neha's class" },
    { day: "Fri", focus: "Strength C", sample: "Full body · 6 lifts · 45 min" },
    { day: "Sat", focus: "Group HIIT", sample: "30 min studio class" },
    { day: "Sun", focus: "Rest", sample: "Walk + stretch" },
  ],
};

export function WorkoutPlanner() {
  const [goal, setGoal] = useState<(typeof goals)[number]>("Fat Loss");
  const plan = splits[goal];

  return (
    <ToolShell
      title="7-Day Workout Plan"
      eyebrow="Free Workout Planner"
      icon={<Dumbbell className="h-4 w-4 text-blood-400" />}
    >
      <div className="flex flex-wrap gap-2">
        {goals.map((g) => (
          <button
            key={g}
            onClick={() => setGoal(g)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              goal === g
                ? "bg-blood-gradient text-white"
                : "border border-white/10 bg-white/[0.03] text-white/70 hover:border-blood-500/30"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {plan.map((d) => (
          <div
            key={d.day}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-xl uppercase tracking-wide text-white">
                {d.day}
              </p>
              <span className="rounded-full border border-blood-500/30 bg-blood-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-blood-300">
                {d.focus}
              </span>
            </div>
            <p className="mt-3 text-sm text-white/65">{d.sample}</p>
          </div>
        ))}
      </div>
    </ToolShell>
  );
}
