import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  bg = "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2400&q=80",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  bg?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28",
        className
      )}
    >
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${bg}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/80 to-ink-950" />
        <div className="absolute inset-0 bg-radial-glow opacity-60" />
        <div className="absolute inset-0 bg-hero-grid bg-[size:56px_56px] opacity-[0.05]" />
      </div>
      <div className="container-x">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 max-w-4xl font-display text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
