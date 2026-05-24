import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Marquee({
  children,
  className,
  pauseOnHover = false,
}: {
  children: ReactNode;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden mask-fade-r [--gap:3rem]",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)] animate-marquee",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
