import { Flame, Star, Trophy, Zap, Heart, Award } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const items = [
  { icon: Flame, text: "1,200+ Lives Transformed" },
  { icon: Star, text: "4.7★ on Google · 174+ Reviews" },
  { icon: Trophy, text: "Sheikhpura's #1 Premium Gym" },
  { icon: Zap, text: "Open 17.5 hrs · 7 Days A Week" },
  { icon: Heart, text: "Certified Coaches · 10+ Yrs Experience" },
  { icon: Award, text: "Imported Commercial Equipment" },
];

export function MarqueeStrip() {
  return (
    <div className="relative border-y border-white/10 bg-ink-950/60 backdrop-blur-md">
      <Marquee className="py-5">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={i}
              className="flex shrink-0 items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-white/70"
            >
              <Icon className="h-4 w-4 text-blood-400" />
              {it.text}
              <span className="text-blood-500">/</span>
            </div>
          );
        })}
      </Marquee>
    </div>
  );
}
