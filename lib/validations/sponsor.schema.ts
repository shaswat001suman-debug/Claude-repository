import { z } from "zod";

export const sponsorSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person name is required"),
  designation: z.string().min(2, "Designation is required"),
  email: z.string().email("Valid email address is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  sponsorshipCategory: z.string().min(1, "Please select a sponsorship category"),
  brandingObjective: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy policy"),
  honeypot: z.string().max(0, "").optional(),
});

export type SponsorFormData = z.infer<typeof sponsorSchema>;
