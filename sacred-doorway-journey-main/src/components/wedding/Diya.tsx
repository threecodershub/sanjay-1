export function Diya({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <div className="animate-flicker relative h-8 w-4">
        <div
          className="absolute inset-x-0 bottom-0 h-8 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 50% 80%, #fff7c2 0%, #ffb84d 30%, #ff6a00 60%, transparent 75%)",
            filter: "blur(2px)",
          }}
        />
        <div
          className="absolute left-1/2 bottom-1 h-5 w-2 -translate-x-1/2 rounded-full"
          style={{
            background:
              "linear-gradient(to top, #ffd54a, #fff3a0 50%, #ffffff 100%)",
          }}
        />
      </div>
      <div className="-mt-1 h-3 w-10 rounded-b-full bg-gradient-to-b from-[#c98a3a] via-[#8a4a16] to-[#3a1d08] shadow-[0_4px_8px_rgba(0,0,0,0.6)]" />
    </div>
  );
}