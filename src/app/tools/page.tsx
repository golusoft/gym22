import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { BmiCalculator } from "@/components/tools/bmi-calculator";
import { CalorieCalculator } from "@/components/tools/calorie-calculator";
import { WaterCalculator } from "@/components/tools/water-calculator";
import { BodyFatCalculator } from "@/components/tools/body-fat";
import { WorkoutPlanner } from "@/components/tools/workout-planner";
import { GoalSelector } from "@/components/tools/goal-selector";

export const metadata: Metadata = {
  title: "Free Fitness Tools · BMI · Calories · Water · Body Fat",
  description:
    "Free interactive fitness tools from Fitness First Gym. BMI, daily calorie, water intake, body fat estimator, workout planner and goal selector.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive Tools"
        title={
          <>
            Free fitness tools to map your{" "}
            <span className="text-gradient-blood">starting line</span>.
          </>
        }
        description="Calculate, plan, and visualize your transformation. Then come let our coaches turn the numbers into reality."
        bg="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=2400&q=80"
      />

      <Section className="!pt-10">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal><BmiCalculator /></Reveal>
          <Reveal delay={0.05}><BodyFatCalculator /></Reveal>
          <Reveal delay={0.1}><CalorieCalculator /></Reveal>
          <Reveal delay={0.15}><WaterCalculator /></Reveal>
        </div>
        <div className="container-x mt-6 space-y-6">
          <Reveal delay={0.05}><GoalSelector /></Reveal>
          <Reveal delay={0.1}><WorkoutPlanner /></Reveal>
        </div>
      </Section>
    </>
  );
}
