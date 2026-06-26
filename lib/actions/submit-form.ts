"use server";

// Form submission Server Actions
// TODO: Connect to CRM, Google Sheets, email notification, or webhook.
// Set FORM_WEBHOOK_URL in .env to enable webhook delivery.
// Each action receives typed form data and returns { success, message }.

type FormResult = { success: boolean; message: string };

async function submitToWebhook(formType: string, data: Record<string, unknown>): Promise<void> {
  const webhookUrl = process.env.FORM_WEBHOOK_URL;
  if (!webhookUrl) return; // No webhook configured — form data logged server-side only
  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ formType, submittedAt: new Date().toISOString(), ...data }),
  });
}

export async function submitExhibitorInquiry(data: Record<string, unknown>): Promise<FormResult> {
  try {
    await submitToWebhook("exhibitor_inquiry", data);
    return {
      success: true,
      message:
        "Thank you for your interest in exhibiting at India Battery International Show 2026. Our expo team will contact you shortly with booth availability and participation details.",
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again or contact us directly." };
  }
}

export async function submitVisitorRegistration(data: Record<string, unknown>): Promise<FormResult> {
  try {
    await submitToWebhook("visitor_registration", data);
    return {
      success: true,
      message:
        "Thank you for registering your interest. You will receive event updates and visitor information from the India Battery International Show 2026 team.",
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again or contact us directly." };
  }
}

export async function submitSponsorInquiry(data: Record<string, unknown>): Promise<FormResult> {
  try {
    await submitToWebhook("sponsor_inquiry", data);
    return {
      success: true,
      message:
        "Thank you for your sponsorship inquiry. Our team will share suitable branding and partnership opportunities with you shortly.",
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again or contact us directly." };
  }
}

export async function submitBrochureRequest(data: Record<string, unknown>): Promise<FormResult> {
  try {
    await submitToWebhook("brochure_request", data);
    return {
      success: true,
      message:
        "Thank you. Your brochure download link has been noted. Our team will send it to your email, or click the download button below.",
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again or contact us directly." };
  }
}

export async function submitContactForm(data: Record<string, unknown>): Promise<FormResult> {
  try {
    await submitToWebhook("contact_form", data);
    return {
      success: true,
      message:
        "Thank you for reaching out. Our team will respond to your inquiry within 1–2 business days.",
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again or contact us directly." };
  }
}
