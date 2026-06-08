import { Car, Users, Sparkles, MessageCircle } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { Reveal, Stagger, StaggerItem, HoverCard } from "./motion";

type CarModel = {
  name: string;
  type: string;
  seats: number;
  note: string;
  gradient: string;
  image?: string; // real photo (in /public/fleet); falls back to gradient + icon
  imagePosition?: string; // Tailwind object-position class to frame the photo
};

// Cars with a real photo use it; the rest show a styled placeholder.
// Drop more photos into /public/fleet and add an `image` path to swap them in.
const fleet: CarModel[] = [
  { name: "Executive Sedan", type: "Sedan", seats: 4, note: "Sleek & modern", gradient: "from-zinc-700 to-zinc-900", image: "/fleet/audi-a6.jpg", imagePosition: "object-bottom" },
  { name: "Luxury SUV", type: "SUV", seats: 5, note: "Bold & spacious", gradient: "from-brand-blue to-brand-blue-dark", image: "/fleet/bmw.jpg", imagePosition: "object-bottom" },
  { name: "Luxury Sedan", type: "Sedan", seats: 4, note: "Wedding-ready", gradient: "from-slate-700 to-slate-900", image: "/fleet/benz-new.jpg" },
  { name: "Sports Luxury Sedan", type: "Sedan", seats: 4, note: "Wedding-ready", gradient: "from-emerald-900 to-slate-900", image: "/fleet/jaguar.jpg", imagePosition: "object-bottom" },
];

export default function Fleet() {
  return (
    <section id="fleet" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
              Our fleet
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              Pick your perfect ride
            </h2>
          </div>
          <p className="max-w-sm text-slate-600 sm:text-right">
            A hand-picked range of premium and luxury cars — spotless,
            chauffeur-ready and decorated to suit your event.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((c) => (
            <StaggerItem key={c.name}>
              <HoverCard className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${c.gradient}`}>
                  {c.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.image}
                      alt={c.name}
                      className={`absolute inset-0 h-full w-full object-cover ${c.imagePosition ?? "object-center"}`}
                    />
                  ) : (
                    <Car className="h-20 w-20 text-white/85" strokeWidth={1.4} />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-blue shadow-sm">
                    {c.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {c.name}
                  </h3>
                  <div className="mt-3 flex gap-5 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" /> {c.seats} seats
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" /> {c.note}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Rental</p>
                      <p className="font-heading text-base font-extrabold text-slate-900">
                        On request
                      </p>
                    </div>
                    <a
                      href={waLink(`Hi ${site.name}, I'd like a quote for the ${c.name} for an event. Please share availability & rates.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
                    >
                      <MessageCircle className="h-4 w-4" /> Get Quote
                    </a>
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
