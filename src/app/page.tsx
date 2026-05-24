import { Hero } from "@/components/home/hero";
import { MarqueeStrip } from "@/components/home/marquee-strip";
import { StatsBlock } from "@/components/home/stats";
import { Features } from "@/components/home/features";
import { TransformationsPreview } from "@/components/home/transformations-preview";
import { PlansPreview } from "@/components/home/plans-preview";
import { Showcase } from "@/components/home/showcase";
import { Testimonials } from "@/components/home/testimonials";
import { Faq } from "@/components/home/faq";
import { CtaBanner } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <StatsBlock />
      <Features />
      <TransformationsPreview />
      <PlansPreview />
      <Showcase />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </>
  );
}
