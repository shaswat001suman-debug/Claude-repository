"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { visitorSchema, type VisitorFormData } from "@/lib/validations/visitor.schema";
import { submitVisitorRegistration } from "@/lib/actions/submit-form";
import { VISITOR_CATEGORY_OPTIONS, VISIT_PURPOSES } from "@/lib/constants/visitors";
import { FormField, inputClass, selectClass } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { trackFormSubmit } from "@/lib/utils/analytics";

export function VisitorRegistrationForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<VisitorFormData>({ resolver: zodResolver(visitorSchema) });

  async function onSubmit(data: VisitorFormData) {
    const result = await submitVisitorRegistration(data as unknown as Record<string, unknown>);
    if (result.success) {
      trackFormSubmit("visitor_registration");
      setSuccessMsg(result.message);
      reset();
    }
  }

  if (successMsg) return <FormSuccess message={successMsg} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Full Name" htmlFor="fullName" error={errors.fullName?.message} required>
          <input id="fullName" {...register("fullName")} className={inputClass} placeholder="Your full name" aria-invalid={!!errors.fullName} />
        </FormField>
        <FormField label="Company / Institution" htmlFor="company" error={errors.company?.message} required>
          <input id="company" {...register("company")} className={inputClass} placeholder="Company or institution" aria-invalid={!!errors.company} />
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
        <FormField label="City" htmlFor="city" error={errors.city?.message} required>
          <input id="city" {...register("city")} className={inputClass} placeholder="City" aria-invalid={!!errors.city} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Visitor Category" htmlFor="visitorCategory" error={errors.visitorCategory?.message} required>
          <select id="visitorCategory" {...register("visitorCategory")} className={selectClass} defaultValue="" aria-invalid={!!errors.visitorCategory}>
            <option value="" disabled>Select your category</option>
            {VISITOR_CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </FormField>
        <FormField label="Purpose of Visit" htmlFor="purpose" error={errors.purpose?.message} required>
          <select id="purpose" {...register("purpose")} className={selectClass} defaultValue="" aria-invalid={!!errors.purpose}>
            <option value="" disabled>Select purpose</option>
            {VISIT_PURPOSES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </FormField>
      </div>

      <FormField label="Area of Interest (optional)" htmlFor="interestArea" error={errors.interestArea?.message}>
        <input id="interestArea" {...register("interestArea")} className={inputClass} placeholder="E.g., Battery cells, EV charging, Energy storage" />
      </FormField>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="consent" {...register("consent")} className="mt-1 w-4 h-4 accent-brand-red shrink-0" aria-invalid={!!errors.consent} />
        <label htmlFor="consent" className="text-sm text-text-secondary">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-brand-cyan hover:underline" target="_blank">Privacy Policy</a>
          {" "}and consent to receiving event communications from India Battery International Show 2026.
          {errors.consent && <span className="block text-red-400 text-xs mt-1">{errors.consent.message}</span>}
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-red hover:bg-red-700 disabled:opacity-60 text-white font-inter font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2">
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</> : "Register as Visitor"}
      </button>
    </form>
  );
}
