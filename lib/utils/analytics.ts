// Analytics event stubs — wire up GTM/GA4 events here when IDs are provided.
// Replace NEXT_PUBLIC_GTM_ID and NEXT_PUBLIC_GA_ID in .env with real values.

export function trackFormSubmit(formType: string) {
  void formType;
  // TODO: window.dataLayer?.push({ event: 'form_submit', form_type: formType });
}

export function trackCTAClick(ctaLabel: string, destination: string) {
  void ctaLabel;
  void destination;
  // TODO: window.dataLayer?.push({ event: 'cta_click', cta_label: ctaLabel, destination });
}

export function trackBrochureDownload() {
  // TODO: window.dataLayer?.push({ event: 'brochure_download' });
}

export function trackWhatsAppClick(contactName: string) {
  void contactName;
  // TODO: window.dataLayer?.push({ event: 'whatsapp_click', contact_name: contactName });
}
