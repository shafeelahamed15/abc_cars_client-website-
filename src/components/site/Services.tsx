import { Heart, Briefcase, Crown, PartyPopper } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { Reveal, Stagger, StaggerItem, HoverCard } from "./motion";

const services = [
  {
    icon: Heart,
    title: "Weddings",
    desc: "Make your big day unforgettable with elegant, beautifully decorated luxury cars for a grand bridal entrance.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    desc: "Impress clients and executives with premium cars for conferences, roadshows, product launches and VIP guest pickups.",
  },
  {
    icon: Crown,
    title: "VIP Services",
    desc: "Discreet, premium transport for dignitaries, celebrities and special guests — arranged with complete care.",
  },
  {
    icon: PartyPopper,
    title: "Birthdays & Celebrations",
    desc: "Arrive in style for birthdays, anniversaries, receptions and every milestone worth celebrating.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
            What we offer
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Luxury cars for every occasion
          </h2>
          <p className="mt-3 text-slate-600">
            Whatever you&apos;re celebrating, {site.name} has the perfect car to
            match the moment.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <HoverCard className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
                <a
                  href={waLink(`Hi ${site.name}, I'm interested in: ${s.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-brand-blue hover:text-brand-blue-dark"
                >
                  Enquire now →
                </a>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
