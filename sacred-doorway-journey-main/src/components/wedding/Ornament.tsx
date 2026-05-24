export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="ornament-divider w-24 sm:w-40" />
      <svg width="40" height="20" viewBox="0 0 40 20" fill="none" aria-hidden>
        <path
          d="M20 2 L24 10 L20 18 L16 10 Z M2 10 L16 10 M24 10 L38 10"
          stroke="url(#g)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="10" r="2.5" fill="url(#g)" />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="40" y2="0">
            <stop stopColor="#b8862e" />
            <stop offset="0.5" stopColor="#f5e6a8" />
            <stop offset="1" stopColor="#b8862e" />
          </linearGradient>
        </defs>
      </svg>
      <span className="ornament-divider w-24 sm:w-40" />
    </div>
  );
}