import { Reveal } from "./motion";

const brands = ["Mercedes-Benz", "BMW", "Audi", "Jaguar"];

export default function LogoStrip() {
  // Duplicate the list so the marquee can loop seamlessly.
  const track = [...brands, ...brands];

  return (
    <section className="border-b border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Trusted with the world&apos;s finest marques
          </p>
        </Reveal>
      </div>

      <div className="relative mt-8 overflow-hidden">
        {/* fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max animate-marquee gap-16 pr-16">
          {track.map((b, i) => (
            <span
              key={i}
              className="font-heading text-xl font-bold uppercase tracking-[0.2em] text-slate-300 sm:text-2xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
