"use client";

import { useState } from "react";
import { Phone, Menu, X, MessageCircle } from "lucide-react";
import { site, telLink, waLink } from "@/lib/site";
import Logo from "./Logo";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]">
      {/* Top contact strip */}
      <div className="hidden border-b border-white/10 bg-black md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-sm text-slate-400">
          <span>Luxury Event Cars in {site.cityShort} · Open 24/7</span>
          <a href={telLink} className="flex items-center gap-2 font-medium text-brand-sky hover:text-white">
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Logo compact />

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-sky"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slate-900"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-white md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-black md:hidden">
          <nav className="flex flex-col px-6 py-3">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3 text-base font-medium text-slate-200"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2">
              <a href={telLink} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/30 py-2.5 text-sm font-semibold text-white">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-sm font-semibold text-white">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
