import { Ornament } from "./Ornament";

export function SectionHeading({
  eyebrow,
  title,
  tamil,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  tamil?: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-16">
      {eyebrow && (
        <p className="font-display tracking-[0.4em] text-xs sm:text-sm text-[oklch(0.78_0.14_82)] mb-4">
          {eyebrow}
        </p>
      )}
      {tamil && <p className="font-tamil text-lg text-[oklch(0.88_0.1_88)]/80 mb-2">{tamil}</p>}
      <h2 className="font-display text-4xl sm:text-6xl text-gold-gradient mb-4">{title}</h2>
      <Ornament className="mb-4" />
      {subtitle && (
        <p className="font-serif italic text-[oklch(0.86_0.05_78)]/80 max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}