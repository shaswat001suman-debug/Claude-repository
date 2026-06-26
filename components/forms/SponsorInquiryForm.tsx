"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { sponsorSchema, type SponsorFormData } from "@/lib/validations/sponsor.schema";
import { submitSponsorInquiry } from "@/lib/actions/submit-form";
import { SPONSOR_CATEGORY_OPTIONS } from "@/lib/constants/sponsors";
import { FormField, inputClass, selectClass, textareaClass } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { trackFormSubmit } from "@/lib/utils/analytics";

export function SponsorInquiryForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<SponsorFormData>({ resolver: zodResolver(sponsorSchema) });

  async function onSubmit(data: SponsorFormData) {
    const result = await submitSponsorInquiry(data as unknown as Record<string, unknown>);
    if (result.success) {
      trackFormSubmit("sponsor_inquiry");
      setSuccessMsg(result.message);
      reset();
    }
  }

  if (successMsg) return <FormSuccess message={successMsg} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Company Name" htmlFor="companyName" error={errors.companyName?.message} required>
          <input id="companyName" {...register("companyName")} className={inputClass} placeholder="Your company name" aria-invalid={!!errors.companyName} />
        </FormField>
        <FormField label="Contact Person" htmlFor="contactPerson" error={errors.contactPerson?.message} required>
          <input id="contactPerson" {...register("contactPerson")} className={inputClass} placeholder="Full name" aria-invalid={!!errors.contactPerson} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Designation" htmlFor="designation" error={errors.designation?.message} required>
          <input id="designation" {...register("designation")} className={inputClass} placeholder="Your designation" aria-invalid={!!errors.designation} />
        </FormField>
        <FormField label="Email Address" htmlFor="email" error={errors.email?.message} required>
          <input id="email" type="email" {...register("email")} className={inputClass} placeholder="you@company.com" aria-invalid={!!errors.email} />
        </FormField>
      </div>

      <FormField label="Mobile Number" htmlFor="mobile" error={errors.mobile?.message} required>
        <input id="mobile" type="tel" {...register("mobile")} className={inputClass} placeholder="+91 XXXXX XXXXX" aria-invalid={!!errors.mobile} />
      </FormField>

      <FormField label="Sponsorship Category Interest" htmlFor="sponsorshipCategory" error={errors.sponsorshipCategory?.message} required>
        <select id="sponsorshipCategory" {...register("sponsorshipCategory")} className={selectClass} defaultValue="" aria-invalid={!!errors.sponsorshipCategory}>
          <option value="" disabled>Select sponsorship tier</option>
          {SPONSOR_CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </FormField>

      <FormField label="Branding Objective (optional)" htmlFor="brandingObjective" error={errors.brandingObjective?.message}>
        <input id="brandingObjective" {...register("brandingObjective")} className={inputClass} placeholder="E.g., brand awareness, lead generation, product launch" />
      </FormField>

      <FormField label="Message (optional)" htmlFor="message" error={errors.message?.message}>
        <textarea id="message" {...register("message")} rows={3} className={textareaClass} placeholder="Tell us about your sponsorship goals or any specific requirements" />
      </FormField>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="consent" {...register("consent")} className="mt-1 w-4 h-4 accent-brand-red shrink-0" aria-invalid={!!errors.consent} />
        <label htmlFor="consent" className="text-sm text-text-secondary">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-brand-cyan hover:underline" target="_blank">Privacy Policy</a>
          {" "}and consent to being contacted about sponsorship opportunities.
          {errors.consent && <span className="block text-red-400 text-xs mt-1">{errors.consent.message}</span>}
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-red hover:bg-red-700 disabled:opacity-60 text-white font-inter font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2">
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</> : "Request Sponsorship Deck"}
      </button>
    </form>
  );
}
