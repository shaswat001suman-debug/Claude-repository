import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

type BadgeVariant = "red" | "cyan" | "blue" | "outline" | "surface";

const variants: Record<BadgeVariant, string> = {
  red: "bg-brand-red/10 text-brand-red border-brand-red/20",
  cyan: "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20",
  blue: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
  outline: "bg-transparent text-text-secondary border-brand-border",
  surface: "bg-brand-elevated text-text-secondary border-brand-border",
};

export function Badge({
  children,
  variant = "outline",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-inter font-medium rounded-full border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
