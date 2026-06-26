import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CONTACTS } from "@/lib/constants/event";

export function StickyMobileCTA() {
  const contact = CONTACTS[0];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-border bg-brand-dark/95 backdrop-blur-md safe-area-pb lg:hidden">
      <div className="flex items-stretch h-14">
        <Link
          href="/exhibit/book-stall"
          className="flex flex-1 items-center justify-center bg-brand-red text-sm font-inter font-bold text-white transition-colors hover:bg-red-700 active:bg-red-800"
        >
          Book Stall
        </Link>
        <div className="w-px bg-brand-border" />
        <Link
          href="/visit/register"
          className="flex flex-1 items-center justify-center text-sm font-inter font-bold text-brand-green transition-colors hover:bg-brand-green/10 active:bg-brand-green/20"
        >
          Register
        </Link>
        <div className="w-px bg-brand-border" />
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 text-sm font-inter font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/10 active:bg-[#25D366]/20"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
