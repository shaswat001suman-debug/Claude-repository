"use client";

import { CONTACTS } from "@/lib/constants/event";
import { trackWhatsAppClick } from "@/lib/utils/analytics";

export function WhatsAppButton() {
  const contact = CONTACTS[0];

  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(contact.name)}
      aria-label={`Chat on WhatsApp with ${contact.name}`}
      className="fixed bottom-20 right-4 z-40 lg:bottom-8 lg:right-6 w-13 h-13 flex items-center justify-center bg-[#25D366] hover:bg-[#20c55a] rounded-full shadow-lg transition-all duration-200 hover:scale-110"
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-white"
        aria-hidden="true"
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.829.738 5.48 2.027 7.788L0 32l8.398-2.003A15.945 15.945 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.28 13.28 0 01-6.782-1.856l-.486-.289-5.04 1.2 1.222-4.916-.317-.504A13.295 13.295 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.264-9.986c-.398-.2-2.356-1.162-2.72-1.295-.365-.133-.63-.2-.895.2-.266.4-1.028 1.295-1.26 1.561-.232.266-.465.3-.863.1-.398-.2-1.68-.62-3.2-1.98-1.183-1.057-1.982-2.364-2.213-2.764-.232-.4-.025-.615.174-.814.178-.178.398-.465.597-.697.2-.233.266-.4.4-.666.132-.266.066-.5-.034-.697-.1-.2-.895-2.156-1.227-2.95-.322-.773-.65-.668-.895-.68l-.763-.013c-.265 0-.697.1-1.063.5-.365.4-1.395 1.363-1.395 3.322s1.428 3.854 1.628 4.12c.2.266 2.81 4.29 6.81 6.016.952.41 1.695.655 2.274.838.955.303 1.825.26 2.512.158.767-.114 2.356-.963 2.688-1.893.332-.93.332-1.727.232-1.893-.1-.166-.365-.266-.763-.466z" />
      </svg>
    </a>
  );
}
