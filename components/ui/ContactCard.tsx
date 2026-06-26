import { Phone, Mail, MessageCircle } from "lucide-react";

interface ContactCardProps {
  name: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsapp: string;
  role?: string;
}

export function ContactCard({ name, phone, phoneHref, email, whatsapp, role }: ContactCardProps) {
  return (
    <div className="relative group rounded-2xl border border-brand-border bg-brand-elevated p-6 transition-all duration-300 hover:border-brand-red/40 hover:-translate-y-1 overflow-hidden">
      {/* Top red accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

      <div className="mb-5">
        <h3 className="font-syne text-lg font-bold text-white">{name}</h3>
        {role && <p className="text-brand-red text-xs font-inter font-semibold uppercase tracking-widest mt-0.5">{role}</p>}
      </div>

      <div className="space-y-3">
        <a
          href={phoneHref}
          className="group/link flex items-center gap-3 text-text-secondary transition-colors hover:text-white"
          aria-label={`Call ${name}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface border border-brand-border transition-colors group-hover/link:border-brand-red/40 group-hover/link:bg-brand-red/10">
            <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
          </span>
          <span className="text-sm font-inter">{phone}</span>
        </a>

        <a
          href={`mailto:${email}`}
          className="group/link flex items-center gap-3 text-text-secondary transition-colors hover:text-white"
          aria-label={`Email ${name}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface border border-brand-border transition-colors group-hover/link:border-brand-green/40 group-hover/link:bg-brand-green/10">
            <Mail className="w-4 h-4 text-brand-green" aria-hidden="true" />
          </span>
          <span className="text-sm font-inter">{email}</span>
        </a>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link flex items-center gap-3 text-text-secondary transition-colors hover:text-[#25D366]"
          aria-label={`WhatsApp ${name}`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface border border-brand-border transition-colors group-hover/link:border-[#25D366]/40 group-hover/link:bg-[#25D366]/10">
            <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
          </span>
          <span className="text-sm font-inter font-semibold text-[#25D366]">Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
