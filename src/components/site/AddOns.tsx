import { UserRound, BadgeCheck, Flower2, Sparkles, MessageCircle } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { Reveal, Stagger, StaggerItem, HoverCard } from "./motion";

type IconType = typeof UserRound;

type AddOn = {
  title: string;
  tag: string;
  image: string;
  imagePosition?: string;
  features: { icon: IconType; label: string }[];
  message: string;
};

const addons: AddOn[] = [
  {
    title: "Chauffeur Service",
    tag: "Chauffeur",
    image: "/fleet/chauffeur-new.jpg",
    imagePosition: "object-center",
    features: [
      { icon: UserRound, label: "Smartly dressed" },
      { icon: BadgeCheck, label: "Verified" },
    ],
    message: "I'd like to add a chauffeur service.",
  },
  {
    title: "Car Decoration",
    tag: "Decoration",
    image: "/fleet/bmw.jpg",
    imagePosition: "object-center",
    features: [
      { icon: Flower2, label: "Flowers & ribbons" },
      { icon: Sparkles, label: "Custom themes" },
    ],
    message: "I'd like to add car decoration.",
  },
];

export default function AddOns() {
  return (
    <section id="addons" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
            Add-on services
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Make it extra special
          </h2>
          <p className="mt-3 text-slate-600">
            Add a professional chauffeur or full car decoration to any booking.
          </p>
        </Reveal>

        <Stagger className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
          {addons.map((a) => (
            <StaggerItem key={a.title}>
              <HoverCard className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl">
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.image}
                    alt={a.title}
                    className={`h-full w-full object-cover ${a.imagePosition ?? "object-center"}`}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-blue shadow-sm">
                    {a.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {a.title}
                  </h3>
                  <div className="mt-3 flex gap-5 text-sm text-slate-500">
                    {a.features.map((f) => (
                      <span key={f.label} className="flex items-center gap-1.5">
                        <f.icon className="h-4 w-4" /> {f.label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Rental</p>
                      <p className="font-heading text-base font-extrabold text-slate-900">
                        On request
                      </p>
                    </div>
                    <a
                      href={waLink(`Hi ${site.name}, ${a.message} Please share availability & rates.`)}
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
