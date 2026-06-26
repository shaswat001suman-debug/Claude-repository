import { z } from "zod";

export const brochureSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Valid email address is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  interestType: z.string().min(1, "Please select your area of interest"),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy policy"),
  honeypot: z.string().max(0, "").optional(),
});

export type BrochureFormData = z.infer<typeof brochureSchema>;
