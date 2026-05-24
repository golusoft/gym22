"use client";

import { useMemo, useState } from "react";
import { Droplets } from "lucide-react";
import { ToolShell, RangeInput } from "./bmi-calculator";

export function WaterCalculator() {
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState(45);
  const [climate, setClimate] = useState<"normal" | "hot">("normal");

  const liters = useMemo(() => {
    let base = weight * 0.033;
    base += (activity / 30) * 0.35;
    if (climate === "hot") base += 0.5;
    return base;
  }, [weight, activity, climate]);

  const glasses = Math.round((liters * 1000) / 250);

  return (
    <ToolShell
      title="Water Intake"
      eyebrow="Hydration Calculator"
      icon={<Droplets className="h-4 w-4 text-blood-400" />}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <RangeInput
            label="Weight"
            value={weight}
            min={30}
            max={200}
            unit="kg"
            onChange={setWeight}
          />
          <RangeInput
            label="Daily Activity"
            value={activity}
            min={0}
            max={180}
            unit="min"
            onChange={setActivity}
          />
          <div>
            <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55">
              Climate
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["normal", "hot"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setClimate(c)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    climate === c
                      ? "bg-blood-gradient text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/70"
                  }`}
                >
                  {c === "normal" ? "Normal" : "Hot / Humid"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
            Target Hydration
          </p>
          <p className="mt-2 font-display text-6xl text-white">
            {liters.toFixed(1)}
            <span className="ml-2 text-xl text-white/55">L / day</span>
          </p>
          <p className="mt-1 text-xs text-white/55">
            ≈ {glasses} glasses (250ml each)
          </p>
          <div className="mt-6 grid grid-cols-8 gap-1.5">
            {Array.from({ length: glasses }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] rounded-md border border-white/10"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(96,165,250,0.15) 0%, rgba(96,165,250,0.45) 100%)",
                  boxShadow: "0 0 12px rgba(96,165,250,0.25) inset",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
