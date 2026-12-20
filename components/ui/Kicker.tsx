import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Kicker({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent",
        className
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-accent-bright" />
      {children}
    </p>
  );
}
