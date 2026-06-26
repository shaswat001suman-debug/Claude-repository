import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  id?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      {label && (
        <p className="text-brand-red text-xs uppercase tracking-[0.2em] font-inter font-semibold mb-3">
          {label}
        </p>
      )}
      <h2 id={id}
        className={cn(
          "font-syne font-bold leading-tight",
          light ? "text-brand-light-text" : "text-white",
          label ? "text-3xl lg:text-4xl" : "text-3xl lg:text-4xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base lg:text-lg leading-relaxed max-w-2xl",
            align === "center" ? "mx-auto" : "",
            light ? "text-slate-600" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
