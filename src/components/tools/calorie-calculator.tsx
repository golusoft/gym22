"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { ToolShell, RangeInput } from "./bmi-calculator";

const ACTIVITIES = [
  { label: "Sedentary", factor: 1.2 },
  { label: "Light", factor: 1.375 },
  { label: "Moderate", factor: 1.55 },
  { label: "Active", factor: 1.725 },
  { label: "Athlete", factor: 1.9 },
];

const GOALS = [
  { label: "Lose Fat", delta: -500 },
  { label: "Maintain", delta: 0 },
  { label: "Gain Muscle", delta: 350 },
];

export function CalorieCalculator() {
  const [sex, setSex] = useState<"male" | "female">("male");
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState(2);
  const [goal, setGoal] = useState(1);

  const result = useMemo(() => {
    const bmr =
      sex === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const tdee = bmr * ACTIVITIES[activity].factor;
    const target = tdee + GOALS[goal].delta;
    const protein = Math.round(weight * 1.8);
    const fat = Math.round((target * 0.25) / 9);
    const carbs = Math.round((target - protein * 4 - fat * 9) / 4);
    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      target: Math.round(target),
      protein,
      fat,
      carbs,
    };
  }, [sex, age, height, weight, activity, goal]);

  return (
    <ToolShell
      title="Calorie Calculator"
      eyebrow="Daily TDEE & Macros"
      icon={<Flame className="h-4 w-4 text-blood-400" />}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
              Sex
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["male", "female"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSex(s)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    sex === s
                      ? "bg-blood-gradient text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/70"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <RangeInput label="Age" value={age} min={15} max={80} unit="yrs" onChange={setAge} />
          <RangeInput label="Height" value={height} min={120} max={220} unit="cm" onChange={setHeight} />
          <RangeInput label="Weight" value={weight} min={30} max={200} unit="kg" onChange={setWeight} />
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
              Activity Level
            </label>
            <div className="flex flex-wrap gap-2">
              {ACTIVITIES.map((a, i) => (
                <button
                  key={a.label}
                  onClick={() => setActivity(i)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition ${
                    activity === i
                      ? "bg-blood-gradient text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/70"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
              Goal
            </label>
            <div className="grid grid-cols-3 gap-2">
              {GOALS.map((g, i) => (
                <button
                  key={g.label}
                  onClick={() => setGoal(i)}
                  className={`rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition ${
                    goal === i
                      ? "bg-blood-gradient text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/70"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
            Daily Target
          </p>
          <p className="mt-2 font-display text-6xl text-white">
            {result.target.toLocaleString()}
            <span className="ml-2 text-xl text-white/55">kcal</span>
          </p>
          <p className="mt-1 text-xs text-white/55">
            BMR {result.bmr} · TDEE {result.tdee}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <Macro label="Protein" value={result.protein} unit="g" color="#FF1F3F" />
            <Macro label="Carbs" value={result.carbs} unit="g" color="#F5C518" />
            <Macro label="Fat" value={result.fat} unit="g" color="#34D399" />
          </div>

          <div className="mt-6 rounded-xl border border-blood-500/30 bg-blood-500/10 p-4 text-xs text-blood-200">
            Want a coach to plan these macros into actual meals? Personal
            Training plan includes a fully customized diet.
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

function Macro({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center">
      <p className="text-[9px] uppercase tracking-[0.25em] text-white/55">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl" style={{ color }}>
        {value}
        <span className="ml-0.5 text-xs text-white/45">{unit}</span>
      </p>
    </div>
  );
}
