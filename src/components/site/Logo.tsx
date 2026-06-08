// ABC Cars logo — brightened + tightly-cropped transparent gold logo.
// A glow + slight saturation make it pop on dark surfaces.

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="inline-flex items-center" aria-label="ABC Cars — Luxury Rental Cars">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-bright.png"
        alt="ABC Cars — Luxury Rental Cars"
        className={`${compact ? "h-24 md:h-16" : "h-24 md:h-20"} w-auto saturate-110 contrast-105 drop-shadow-[0_0_16px_rgba(245,180,0,0.45)]`}
      />
    </a>
  );
}
