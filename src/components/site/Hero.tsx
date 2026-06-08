import { Phone, MessageCircle, Star, ShieldCheck, Clock } from "lucide-react";
import { site, telLink, waLink } from "@/lib/site";
import BookingCard from "./BookingCard";
import { Reveal, AnimatedHeading } from "./motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl" />
      </div>

      {/* Faint car silhouette */}
      <svg
        viewBox="0 0 1200 300"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-full opacity-[0.06]"
        fill="currentColor"
        aria-hidden
      >
        <path d="M120 220c-30 0-60-10-60-40 0-20 20-40 60-50l180-40c60-30 140-50 240-50s180 20 260 60l160 30c80 10 120 40 120 70 0 20-20 40-60 40H120z" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        {/* Left: copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-200">
              <span className="h-2 w-2 rounded-full bg-brand-gold" /> Luxury Event Cars · {site.cityShort}
            </span>
          </Reveal>

          <AnimatedHeading
            words={[
              { text: "Arrive" },
              { text: "in" },
              { text: "Grand", className: "text-brand-gold" },
              { text: "Style", className: "text-brand-sky" },
            ]}
            className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          />

          <Reveal delay={0.15}>
            <p className="mt-4 max-w-xl text-lg text-slate-300">
              Premium luxury cars for weddings, corporate events, VIP occasions
              and celebrations across {site.city}. Make a grand entrance with a
              spotless, chauffeur-ready car — booked in minutes.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-green-900/30 transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" /> Book on WhatsApp
              </a>
              <a
                href={telLink}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Phone className="h-5 w-5" /> Call Us
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm">
              <span className="flex items-center gap-2 text-slate-200">
                <Clock className="h-5 w-5 text-brand-gold" /> 24/7 Available
              </span>
              <span className="flex items-center gap-2 text-slate-200">
                <ShieldCheck className="h-5 w-5 text-brand-gold" /> Decorated on Request
              </span>
              <span className="flex items-center gap-2 text-slate-200">
                <Star className="h-5 w-5 fill-brand-gold text-brand-gold" /> 4.9/5 Rated
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right: booking card */}
        <Reveal delay={0.3}>
          <BookingCard />
        </Reveal>
      </div>
    </section>
  );
}
