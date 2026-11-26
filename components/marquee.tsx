import { techMarquee } from "@/lib/data";

export function Marquee() {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div className="relative z-10 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10">
        {items.map((t, i) => (
          <span key={i} className="font-display text-lg font-semibold text-muted">
            {t} <span className="ml-10 text-brand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
