import { z } from "zod";

export const visitorSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  company: z.string().min(2, "Company or institution name is required"),
  designation: z.string().min(2, "Designation is required"),
  email: z.string().email("Valid email address is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  city: z.string().min(2, "City is required"),
  visitorCategory: z.string().min(1, "Please select your visitor category"),
  interestArea: z.string().optional(),
  purpose: z.string().min(1, "Please select your purpose of visit"),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy policy"),
  honeypot: z.string().max(0, "").optional(),
});

export type VisitorFormData = z.infer<typeof visitorSchema>;
