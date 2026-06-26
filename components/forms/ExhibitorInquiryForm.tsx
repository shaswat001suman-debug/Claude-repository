"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { exhibitorSchema, type ExhibitorFormData } from "@/lib/validations/exhibitor.schema";
import { submitExhibitorInquiry } from "@/lib/actions/submit-form";
import { PRODUCT_CATEGORIES, STALL_SIZES } from "@/lib/constants/exhibitors";
import { FormField, inputClass, selectClass, textareaClass } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { trackFormSubmit } from "@/lib/utils/analytics";

export function ExhibitorInquiryForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ExhibitorFormData>({ resolver: zodResolver(exhibitorSchema) });

  async function onSubmit(data: ExhibitorFormData) {
    const result = await submitExhibitorInquiry(data as unknown as Record<string, unknown>);
    if (result.success) {
      trackFormSubmit("exhibitor_inquiry");
      setSuccessMsg(result.message);
      reset();
    }
  }

  if (successMsg) return <FormSuccess message={successMsg} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot — hidden from real users */}
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Company Name" htmlFor="companyName" error={errors.companyName?.message} required>
          <input id="companyName" {...register("companyName")} className={inputClass} placeholder="Your company name" aria-invalid={!!errors.companyName} aria-describedby={errors.companyName ? "companyName-error" : undefined} />
        </FormField>
        <FormField label="Contact Person" htmlFor="contactPerson" error={errors.contactPerson?.message} required>
          <input id="contactPerson" {...register("contactPerson")} className={inputClass} placeholder="Full name" aria-invalid={!!errors.contactPerson} aria-describedby={errors.contactPerson ? "contactPerson-error" : undefined} />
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Mobile Number" htmlFor="mobile" error={errors.mobile?.message} required>
          <input id="mobile" type="tel" {...register("mobile")} className={inputClass} placeholder="+91 XXXXX XXXXX" aria-invalid={!!errors.mobile} />
        </FormField>
        <FormField label="Company Website" htmlFor="website" error={errors.website?.message}>
          <input id="website" type="url" {...register("website")} className={inputClass} placeholder="https://yourwebsite.com" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="City" htmlFor="city" error={errors.city?.message} required>
          <input id="city" {...register("city")} className={inputClass} placeholder="City" aria-invalid={!!errors.city} />
        </FormField>
        <FormField label="Country" htmlFor="country" error={errors.country?.message} required>
          <input id="country" {...register("country")} className={inputClass} placeholder="Country" defaultValue="India" aria-invalid={!!errors.country} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Product / Service Category" htmlFor="productCategory" error={errors.productCategory?.message} required>
          <select id="productCategory" {...register("productCategory")} className={selectClass} aria-invalid={!!errors.productCategory} defaultValue="">
            <option value="" disabled>Select category</option>
            {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </FormField>
        <FormField label="Stall Size Interest" htmlFor="stallSize" error={errors.stallSize?.message} required>
          <select id="stallSize" {...register("stallSize")} className={selectClass} aria-invalid={!!errors.stallSize} defaultValue="">
            <option value="" disabled>Select stall size</option>
            {STALL_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>
      </div>

      <FormField label="Sponsorship Interest (optional)" htmlFor="sponsorshipInterest" error={errors.sponsorshipInterest?.message}>
        <input id="sponsorshipInterest" {...register("sponsorshipInterest")} className={inputClass} placeholder="E.g., Gold Sponsor, Title Sponsor" />
      </FormField>

      <FormField label="Message (optional)" htmlFor="message" error={errors.message?.message}>
        <textarea id="message" {...register("message")} rows={3} className={textareaClass} placeholder="Any specific requirements or questions?" />
      </FormField>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          {...register("consent")}
          className="mt-1 w-4 h-4 accent-brand-red shrink-0"
          aria-invalid={!!errors.consent}
        />
        <label htmlFor="consent" className="text-sm text-text-secondary">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-brand-cyan hover:underline" target="_blank">Privacy Policy</a>
          {" "}and consent to being contacted by the India Battery International Show 2026 team.
          {errors.consent && <span className="block text-red-400 text-xs mt-1">{errors.consent.message}</span>}
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-red hover:bg-red-700 disabled:opacity-60 text-white font-inter font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</> : "Request Exhibitor Kit"}
      </button>
    </form>
  );
}
