"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact.schema";
import { submitContactForm } from "@/lib/actions/submit-form";
import { FormField, inputClass, selectClass, textareaClass } from "./FormField";
import { FormSuccess } from "./FormSuccess";
import { trackFormSubmit } from "@/lib/utils/analytics";

const INQUIRY_TYPES = ["Exhibit", "Visit", "Sponsor", "Media", "Partnership", "General Inquiry"];

export function ContactForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(data: ContactFormData) {
    const result = await submitContactForm(data as unknown as Record<string, unknown>);
    if (result.success) {
      trackFormSubmit("contact_form");
      setSuccessMsg(result.message);
      reset();
    }
  }

  if (successMsg) return <FormSuccess message={successMsg} />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Name" htmlFor="name" error={errors.name?.message} required>
          <input id="name" {...register("name")} className={inputClass} placeholder="Your name" aria-invalid={!!errors.name} />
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

      <FormField label="Inquiry Type" htmlFor="inquiryType" error={errors.inquiryType?.message} required>
        <select id="inquiryType" {...register("inquiryType")} className={selectClass} defaultValue="" aria-invalid={!!errors.inquiryType}>
          <option value="" disabled>Select inquiry type</option>
          {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </FormField>

      <FormField label="Message" htmlFor="message" error={errors.message?.message} required>
        <textarea id="message" {...register("message")} rows={4} className={textareaClass} placeholder="How can we help you?" aria-invalid={!!errors.message} />
      </FormField>

      <div className="flex items-start gap-3">
        <input type="checkbox" id="consent" {...register("consent")} className="mt-1 w-4 h-4 accent-brand-red shrink-0" />
        <label htmlFor="consent" className="text-sm text-text-secondary">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-brand-cyan hover:underline" target="_blank">Privacy Policy</a>.
          {errors.consent && <span className="block text-red-400 text-xs mt-1">{errors.consent.message}</span>}
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full py-3.5 bg-brand-red hover:bg-red-700 disabled:opacity-60 text-white font-inter font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2">
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</> : "Send Message"}
      </button>
    </form>
  );
}
