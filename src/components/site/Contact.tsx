"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { site, serviceTypes, telLink, mailLink, waLink } from "@/lib/site";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const buildMessage = () =>
    `Hi ${site.name}, I have an enquiry.%0A` +
    `Name: ${form.name}%0A` +
    `Phone: ${form.phone}%0A` +
    `Service: ${form.service || "—"}%0A` +
    `Message: ${form.message}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(decodeURIComponent(buildMessage())), "_blank");
  };

  const label = "mb-1.5 block text-sm font-medium text-slate-300";
  const field =
    "w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/30";

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 py-20 text-white">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-blue/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left: info */}
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold">
            Get in touch
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            Ready to ride in style?
          </h2>
          <p className="mt-4 max-w-md text-slate-300">
            Reach us any time — we&apos;ll send you a quote within minutes.
            WhatsApp is fastest, but we love a good old phone call too.
          </p>

          <div className="mt-8 space-y-5">
            <a href={telLink} className="flex items-start gap-4 group">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 text-brand-sky">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-slate-400">Phone</span>
                <span className="font-semibold group-hover:text-brand-sky">{site.phoneDisplay}</span>
              </span>
            </a>
            <a href={mailLink} className="flex items-start gap-4 group">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 text-brand-sky">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-slate-400">Email</span>
                <span className="font-semibold group-hover:text-brand-sky">{site.email}</span>
              </span>
            </a>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 text-brand-sky">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-slate-400">Address</span>
                <span className="font-semibold">
                  {site.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          <h3 className="font-heading text-xl font-bold">Send an enquiry</h3>
          <p className="mt-1 text-sm text-slate-400">We&apos;ll reply on WhatsApp.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label className={label} htmlFor="c-name">Full Name</label>
              <input id="c-name" required placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="c-phone">Phone</label>
              <input id="c-phone" required inputMode="tel" placeholder="+91 …" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="c-service">Type of Service</label>
              <select id="c-service" value={form.service} onChange={(e) => update("service", e.target.value)} className={`${field} ${form.service ? "text-white" : "text-slate-500"}`}>
                <option value="" disabled className="text-slate-900">Select a service</option>
                {serviceTypes.map((o) => (
                  <option key={o} value={o} className="text-slate-900">{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows={4} placeholder="Tell us about your trip…" value={form.message} onChange={(e) => update("message", e.target.value)} className={`${field} resize-none`} />
            </div>
          </div>

          <div className="mt-6">
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white transition-transform hover:scale-[1.02]">
              <Send className="h-4 w-4" /> Send via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
