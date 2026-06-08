import { Star, Quote } from "lucide-react";
import { Reveal, Stagger, StaggerItem, HoverCard } from "./motion";

// PLACEHOLDER reviews — replace with the client's real Google reviews.
const reviews = [
  {
    name: "Priya S.",
    text: "Booked the wedding car through ABC Cars — it arrived spotless and beautifully decorated. Our grand entrance was perfect!",
  },
  {
    name: "Karthik R.",
    text: "We used them for a corporate product launch. Premium cars, smartly dressed chauffeurs, and flawless coordination for our VIP guests.",
  },
  {
    name: "Mohammed A.",
    text: "Hired a luxury car for my wife's birthday surprise. Easy WhatsApp booking and the car looked stunning. Highly recommend.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
            Client feedback
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Trusted for life&apos;s biggest moments
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem key={r.name}>
            <HoverCard className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Quote className="absolute right-5 top-5 h-8 w-8 text-brand-blue/10" />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                “{r.text}”
              </p>
              <p className="mt-4 font-heading font-semibold text-slate-900">
                {r.name}
              </p>
            </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
