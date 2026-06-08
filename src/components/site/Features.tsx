import { Sparkles, ShieldCheck, UserCheck, Headphones } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion";

const features = [
  { icon: Sparkles, title: "Spotless & Decorated", desc: "Immaculately cleaned cars, beautifully decorated to match your wedding or event theme." },
  { icon: ShieldCheck, title: "Premium Fleet", desc: "A well-maintained range of luxury sedans, SUVs and special wedding cars to choose from." },
  { icon: UserCheck, title: "Professional Chauffeurs", desc: "Smartly dressed, experienced and courteous chauffeurs who know how to handle the occasion." },
  { icon: Headphones, title: "24/7 Support", desc: "Plan ahead or book last-minute — reach us any time on call or WhatsApp." },
];

export default function Features() {
  return (
    <section id="why" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
            Why choose us
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            The mark of a memorable arrival
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <StaggerItem key={f.title} className="rounded-2xl bg-slate-50 p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold-dark">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
