import jasmine from "@/assets/jasmine.png";

export function Petals({ count = 18 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {items.map((_, i) => {
        const left = (i * 97) % 100;
        const size = 18 + ((i * 13) % 28);
        const dur = 14 + ((i * 7) % 18);
        const delay = (i * 1.3) % 16;
        return (
          <img
            key={i}
            src={jasmine}
            alt=""
            aria-hidden
            className="animate-floatUp absolute opacity-80"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${dur}s`,
              animationDelay: `-${delay}s`,
              filter: "drop-shadow(0 0 6px oklch(0.9 0.05 85 / 0.6))",
            }}
          />
        );
      })}
    </div>
  );
}