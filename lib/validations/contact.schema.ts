import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company is required"),
  email: z.string().email("Valid email address is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  inquiryType: z.string().min(1, "Please select an inquiry type"),
  message: z.string().min(10, "Please enter your message (minimum 10 characters)"),
  consent: z.boolean().refine((v) => v === true, "Please accept the privacy policy"),
  honeypot: z.string().max(0, "").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
