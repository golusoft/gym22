"use client";

import { useMemo, useState } from "react";
import { HeartPulse } from "lucide-react";
import { ToolShell, RangeInput } from "./bmi-calculator";

export function BodyFatCalculator() {
  const [sex, setSex] = useState<"male" | "female">("male");
  const [waist, setWaist] = useState(86);
  const [neck, setNeck] = useState(40);
  const [height, setHeight] = useState(175);
  const [hip, setHip] = useState(95);

  const fat = useMemo(() => {
    if (sex === "male") {
      return (
        86.01 * Math.log10(Math.max(1, waist - neck)) -
        70.041 * Math.log10(Math.max(1, height)) +
        36.76
      );
    }
    return (
      163.205 * Math.log10(Math.max(1, waist + hip - neck)) -
      97.684 * Math.log10(Math.max(1, height)) -
      78.387
    );
  }, [sex, waist, neck, height, hip]);

  const range = (() => {
    if (sex === "male") {
      if (fat < 14) return { label: "Athletic", color: "#34D399" };
      if (fat < 18) return { label: "Fit", color: "#22D3EE" };
      if (fat < 25) return { label: "Average", color: "#F5C518" };
      return { label: "High", color: "#FF1F3F" };
    }
    if (fat < 21) return { label: "Athletic", color: "#34D399" };
    if (fat < 25) return { label: "Fit", color: "#22D3EE" };
    if (fat < 32) return { label: "Average", color: "#F5C518" };
    return { label: "High", color: "#FF1F3F" };
  })();

  return (
    <ToolShell
      title="Body Fat Estimator"
      eyebrow="US Navy Method"
      icon={<HeartPulse className="h-4 w-4 text-blood-400" />}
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
          <RangeInput label="Height" value={height} min={120} max={220} unit="cm" onChange={setHeight} />
          <RangeInput label="Waist" value={waist} min={50} max={140} unit="cm" onChange={setWaist} />
          <RangeInput label="Neck" value={neck} min={25} max={55} unit="cm" onChange={setNeck} />
          {sex === "female" && (
            <RangeInput label="Hip" value={hip} min={60} max={140} unit="cm" onChange={setHip} />
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
            Estimated Body Fat
          </p>
          <p className="mt-2 font-display text-6xl text-white">
            {Math.max(0, fat).toFixed(1)}
            <span className="ml-2 text-xl text-white/55">%</span>
          </p>
          <p
            className="mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em]"
            style={{
              color: range.color,
              background: `${range.color}1A`,
              border: `1px solid ${range.color}55`,
            }}
          >
            {range.label}
          </p>
          <p className="mt-6 text-xs text-white/55">
            Best paired with our in-house InBody-style assessment for clinical
            accuracy. Free with quarterly+ memberships.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
