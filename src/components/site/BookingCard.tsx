"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { site, serviceTypes, waLink } from "@/lib/site";

export default function BookingCard() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    details: "",
    service: "",
  });

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Hi ${site.name}, I'd like to book a luxury car.%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Service: ${form.service || "—"}%0A` +
      `Details: ${form.details || "—"}`;
    window.open(waLink(decodeURIComponent(msg)), "_blank");
  };

  const label = "mb-1.5 block text-sm font-medium text-slate-700";
  const field =
    "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/20";

  return (
    <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-black/30 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Quick Booking
        </h2>
        <span className="rounded-full bg-brand-gold/15 px-3 py-1 text-xs font-semibold text-brand-gold-dark">
          Free Quote
        </span>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={label} htmlFor="qb-name">Full Name</label>
          <input
            id="qb-name"
            required
            placeholder="e.g. Karthik R."
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="qb-phone">Phone</label>
          <input
            id="qb-phone"
            required
            inputMode="tel"
            placeholder="+91 …"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="qb-details">What do you need?</label>
          <textarea
            id="qb-details"
            rows={3}
            placeholder="e.g. Decorated car for a wedding on 12th Dec, pickup from Srirangam…"
            value={form.details}
            onChange={(e) => update("details", e.target.value)}
            className={`${field} resize-none`}
          />
        </div>
        <div>
          <label className={label} htmlFor="qb-service">Type of Service</label>
          <select
            id="qb-service"
            required
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className={`${field} ${form.service ? "text-slate-900" : "text-slate-400"}`}
          >
            <option value="" disabled className="text-slate-900">Select a service</option>
            {serviceTypes.map((t) => (
              <option key={t} value={t} className="text-slate-900">{t}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white transition-transform hover:scale-[1.02]"
        >
          Book via WhatsApp
          <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-center text-xs text-slate-400">
          We&apos;ll respond within minutes · No spam, ever.
        </p>
      </form>
    </div>
  );
}
