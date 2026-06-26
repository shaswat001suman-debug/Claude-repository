"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Download } from "lucide-react";
import { brochureSchema, type BrochureFormData } from "@/lib/validations/brochure.schema";
import { submitBrochureRequest } from "@/lib/actions/submit-form";
import { FormField, inputClass, selectClass } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { trackFormSubmit, trackBrochureDownload } from "@/lib/utils/analytics";

const INTEREST_OPTIONS = ["Exhibit", "Visit", "Sponsor", "Media", "Partnership", "Startup Zone", "Investor Connect"];

// Update with the final brochure URL once the PDF is hosted.
const BROCHURE_URL = process.env.NEXT_PUBLIC_BROCHURE_URL || "/brochures/india-battery-international-show-2026.pdf";

export function BrochureDownloadForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<BrochureFormData>({ resolver: zodResolver(brochureSchema) });

  async function onSubmit(data: BrochureFormData) {
    const result = await submitBrochureRequest(data as unknown as Record<string, unknown>);
    if (result.success) {
      trackFormSubmit("brochure_request");
      trackBrochureDownload();
      setSuccessMsg(result.message);
      reset();
    }
  }

  if (successMsg) {
    return (
      <div className="space-y-4">
        <FormSuccess message={successMsg} />
        <a
          href={BROCHURE_URL}
          download
          className="flex items-center justify-center gap-2 w-full py-3 bg-brand-blue hover:bg-blue-700 text-white font-inter font-semibold rounded-md transition-colors"
        >
          <Download className="w-4 h-4" /> Download Brochure PDF
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Your Name" htmlFor="name" error={errors.name?.message} required>
          <input id="name" {...register("name")} className={inputClass} placeholder="Full name" aria-invalid={!!errors.name} />
        </FormField>
        <FormField label="Company" htmlFor="company" error={errors.company?.message} required>
          <input id="company" {...register("company")} className={inputClass} placeholder="Company name" aria-invalid={!!errors.company} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Email Address" htmlFor="email" error={errors.email?.message} required>
          <input id="email" type="email" {...register("email")} className={inputClass} placeholder="you@company.com" aria-invalid={!!errors.email} />
        </FormField>
        <FormField label="Mobile Number" htmlFor="mobile" error={errors.mobile?.message} required>
          <input id="mobile" type="tel" {...register("mobile")} className={inputClass} placeholder="+91 XXXXX XXXXX" aria-invalid={!!errors.mobile} />
        </FormField>
      </div>

      <FormField label="I am interested in" htmlFor="interestType" error={errors.interestType?.message} required>
        <select id="interestType" {...register("interestType")} className={selectClass} defaultValue="" aria-invalid={!!errors.interestType}>
          <option value="" disabled>Select your interest</option>
          {INTEREST_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </FormField>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="consent" {...register("consent")} className="mt-1 w-4 h-4 accent-brand-red shrink-0" />
        <label htmlFor="consent" className="text-sm text-text-secondary">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-brand-cyan hover:underline" target="_blank">Privacy Policy</a>
          {" "}and consent to receiving the brochure and event updates.
          {errors.consent && <span className="block text-red-400 text-xs mt-1">{errors.consent.message}</span>}
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-red hover:bg-red-700 disabled:opacity-60 text-white font-inter font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2">
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing…</> : <><Download className="w-4 h-4" /> Download Brochure</>}
      </button>
    </form>
  );
}
