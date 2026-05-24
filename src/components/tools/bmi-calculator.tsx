"use client";

import { useMemo, useState } from "react";
import { Activity } from "lucide-react";

function bmiCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", color: "#60A5FA" };
  if (bmi < 25) return { label: "Normal", color: "#34D399" };
  if (bmi < 30) return { label: "Overweight", color: "#F5C518" };
  return { label: "Obese", color: "#FF1F3F" };
}

export function BmiCalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const bmi = useMemo(() => {
    const m = height / 100;
    return weight / (m * m);
  }, [height, weight]);

  const cat = bmiCategory(bmi);
  const pct = Math.min(100, ((bmi - 14) / (40 - 14)) * 100);

  return (
    <ToolShell
      title="BMI Calculator"
      eyebrow="Body Mass Index"
      icon={<Activity className="h-4 w-4 text-blood-400" />}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <RangeInput
            label="Height"
            value={height}
            min={120}
            max={220}
            unit="cm"
            onChange={setHeight}
          />
          <RangeInput
            label="Weight"
            value={weight}
            min={30}
            max={200}
            unit="kg"
            onChange={setWeight}
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
            Your BMI
          </p>
          <p className="mt-2 font-display text-6xl text-white">
            {bmi.toFixed(1)}
          </p>
          <p
            className="mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{
              color: cat.color,
              background: `${cat.color}1A`,
              border: `1px solid ${cat.color}55`,
            }}
          >
            {cat.label}
          </p>
          <div className="relative mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${pct}%`,
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #34D399 35%, #F5C518 65%, #FF1F3F 100%)",
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-white/45">
            <span>14</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

export function ToolShell({
  title,
  eyebrow,
  icon,
  children,
}: {
  title: string;
  eyebrow: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
          {icon}
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-blood-400">
            {eyebrow}
          </p>
          <p className="mt-0.5 font-display text-2xl uppercase tracking-wide text-white">
            {title}
          </p>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function RangeInput({
  label,
  value,
  min,
  max,
  unit,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
          {label}
        </label>
        <span className="font-display text-2xl text-white">
          {value}
          <span className="ml-1 text-xs text-white/55">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-blood-500"
        style={{ accentColor: "#FF1F3F" }}
      />
    </div>
  );
}
