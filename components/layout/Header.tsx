"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { LOGOS } from "@/lib/constants/event";
import { NAV_LINKS } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-200 bg-white/94 shadow-[0_12px_38px_rgba(15,23,42,0.08)] backdrop-blur-md"
          : "border-b border-transparent bg-white/82 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" aria-label="India Battery International Show 2026 home" onClick={closeMenus}>
            <div className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.08)] transition-opacity hover:opacity-90">
              <Image
                src={LOGOS.mainExpo.src}
                alt={LOGOS.mainExpo.alt}
                width={150}
                height={44}
                className="h-auto w-[130px] object-contain sm:w-[150px]"
                style={{ height: "auto" }}
                priority
              />
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const hasChildren = "children" in link && link.children;
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);

              if (hasChildren) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isActive ? "text-brand-red" : "text-slate-700 hover:text-brand-red"
                      )}
                      aria-expanded={openDropdown === link.href}
                    >
                      {link.label}
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openDropdown === link.href && "rotate-180")} />
                    </button>
                    <div
                      className={cn(
                        "glass absolute left-0 top-full mt-1 w-52 origin-top rounded-xl py-1.5 shadow-card-dark transition-all duration-200",
                        openDropdown === link.href ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
                      )}
                    >
                      {"children" in link &&
                        link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={closeMenus}
                            className="mx-1 block rounded-lg px-4 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-brand-red"
                          >
                            {child.label}
                          </Link>
                        ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenus}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-brand-red" : "text-slate-700 hover:text-brand-red"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/exhibit/book-stall"
              className="rounded-full bg-brand-red px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-red-glow"
            >
              Book Stall
            </Link>
            <Link
              href="/visit/register"
              className="rounded-full border border-brand-green px-5 py-2 text-sm font-semibold text-brand-green transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-green hover:text-white"
            >
              Register
            </Link>
          </div>

          <button
            className="rounded-md p-2 text-slate-700 transition-colors hover:text-brand-red lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 top-16 z-40 overflow-y-auto bg-white/98 backdrop-blur-md transition-all duration-300 lg:hidden",
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav className="space-y-1 px-4 py-6" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const hasChildren = "children" in link && link.children;
            return (
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenus}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-red"
                >
                  {link.label}
                </Link>
                {hasChildren && (
                  <div className="mb-1 ml-4 space-y-1 border-l border-slate-200 pl-4">
                    {"children" in link &&
                      link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenus}
                          className="block rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:text-brand-red"
                        >
                          {child.label}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="space-y-3 border-t border-slate-200 pt-6">
            <Link
              href="/exhibit/book-stall"
              onClick={closeMenus}
              className="block rounded-xl bg-brand-red py-3.5 text-center font-semibold text-white transition-colors hover:bg-red-600"
            >
              Book Your Stall
            </Link>
            <Link
              href="/visit/register"
              onClick={closeMenus}
              className="block rounded-xl border border-brand-green py-3.5 text-center font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-white"
            >
              Register as Visitor
            </Link>
            <Link
              href="/download-brochure"
              onClick={closeMenus}
              className="block rounded-xl border border-slate-200 py-3.5 text-center font-medium text-slate-700 transition-colors hover:border-brand-red hover:text-brand-red"
            >
              Download Brochure
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
