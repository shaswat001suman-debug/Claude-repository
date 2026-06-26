"use client";

import { useInView } from "@/lib/hooks/useInView";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number; // ms
  threshold?: number;
}

export function FadeUp({ children, className, delay = 0, threshold }: FadeUpProps) {
  const { ref, inView } = useInView(threshold);

  return (
    <div
      ref={ref}
      className={cn("fade-up-initial", inView && "fade-up-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
