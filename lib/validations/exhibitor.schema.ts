import { z } from "zod";

export const exhibitorSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person name is required"),
  designation: z.string().min(2, "Designation is required"),
  email: z.string().email("Valid email address is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  website: z.string().url("Enter a valid website URL (include https://)").optional().or(z.literal("")),
  city: z.string().min(2, "City is required"),
  country: z.string().min(2, "Country is required"),
  productCategory: z.string().min(1, "Please select a product category"),
  stallSize: z.string().min(1, "Please select a stall size preference"),
  sponsorshipInterest: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy policy"),
  honeypot: z.string().max(0, "").optional(), // anti-spam
});

export type ExhibitorFormData = z.infer<typeof exhibitorSchema>;
