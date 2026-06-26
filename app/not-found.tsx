import type { Metadata } from "next";
import Link from "next/link";
import { Home, Mail, Store } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | India Battery International Show 2026",
  description: "The requested India Battery International Show 2026 page could not be found.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#fff_0%,#f8fafc_50%,#eefdf5_100%)] px-4 py-28">
      <div className="absolute inset-0 bg-grid-static opacity-70" aria-hidden="true" />
      <div className="absolute right-[-8rem] top-20 h-80 w-80 rounded-full bg-brand-red/10 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-10 left-[-8rem] h-80 w-80 rounded-full bg-brand-green/12 blur-3xl" aria-hidden="true" />

      <section className="relative z-10 mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white/92 p-8 text-center shadow-[0_28px_80px_rgba(15,23,42,0.12)] sm:p-12">
        <p className="font-syne text-8xl font-black leading-none text-brand-red/10 sm:text-9xl" aria-hidden="true">
          404
        </p>
        <h1 className="mt-3 font-syne text-3xl font-extrabold text-brand-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-slate-600">
          The page may have moved, but the main show routes are available. Continue to the homepage,
          book exhibition space, or contact the expo team.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            Homepage
          </Link>
          <Link href="/exhibit/book-stall" className="btn-secondary">
            <Store className="h-4 w-4" aria-hidden="true" />
            Book a Stall
          </Link>
          <Link href="/contact" className="btn-ghost">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Team
          </Link>
        </div>
      </section>
    </main>
  );
}
