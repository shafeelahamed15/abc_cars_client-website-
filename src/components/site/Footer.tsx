import { Phone, Mail, MapPin } from "lucide-react";
import { site, telLink, mailLink } from "@/lib/site";
import Logo from "./Logo";

const areas = [
  "Srirangam", "Cantonment", "Thillai Nagar", "Woraiyur",
  "K. K. Nagar", "Thiruverumbur", "Trichy Airport", "Trichy Junction",
];

const cities = ["Perambalur", "Tanjore", "Pudukkottai", "Karur", "Ariyalur"];

const links = [
  { label: "Services", href: "#services" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Why Choose Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start">
          <Logo compact />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Trichy&apos;s premium luxury car rental for weddings, corporate
            events, VIP occasions and celebrations — decorated, chauffeur-ready
            and available 24/7.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-slate-400 transition hover:text-brand-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Areas We Serve</h4>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400">
            {areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-brand-gold">
            Beyond Trichy
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400">
            {cities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={telLink} className="flex items-center gap-2 hover:text-brand-gold">
                <Phone className="h-4 w-4 text-brand-gold" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex items-center gap-2 hover:text-brand-gold">
                <Mail className="h-4 w-4 text-brand-gold" /> {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-gold" /> {site.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {site.name}. All rights reserved. · Designed for {site.city}.
        </p>
      </div>
    </footer>
  );
}
