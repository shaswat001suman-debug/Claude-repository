import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, htmlFor, error, required, children, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={htmlFor} className="block text-sm font-inter font-medium text-slate-700">
        {label}
        {required && <span className="text-brand-red ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1" role="alert" id={`${htmlFor}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// Reusable input/select/textarea base styles
export const inputClass =
  "w-full bg-white border border-slate-200 text-brand-ink placeholder:text-slate-400 rounded-xl px-4 py-2.5 text-sm font-inter transition-colors focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 aria-invalid:border-red-400";

export const selectClass =
  "w-full bg-white border border-slate-200 text-brand-ink rounded-xl px-4 py-2.5 text-sm font-inter transition-colors focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 aria-invalid:border-red-400 appearance-none";

export const textareaClass =
  "w-full bg-white border border-slate-200 text-brand-ink placeholder:text-slate-400 rounded-xl px-4 py-2.5 text-sm font-inter transition-colors focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 aria-invalid:border-red-400 resize-none";
