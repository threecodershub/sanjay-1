import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import palaceTemple from "@/assets/palace-temple.jpg";
import bride from "@/assets/bride.png";
import groom from "@/assets/groom.png";
import rangoli from "@/assets/rangoli.png";
import jasmine from "@/assets/jasmine.png";
import { Diya } from "./Diya";

type Phase = "dawn" | "scene" | "opening" | "reveal";

const COUPLE = { groom: "Arjun", bride: "Meera" };

function useAmbientMusic(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 3);
    master.connect(ctx.destination);

    // Drone (veena-like)
    const drone = ctx.createOscillator();
    drone.type = "sawtooth";
    drone.frequency.value = 130.81; // C3
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.08;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 700;
    drone.connect(filter).connect(droneGain).connect(master);
    drone.start();

    const fifth = ctx.createOscillator();
    fifth.type = "triangle";
    fifth.frequency.value = 196.0; // G3
    const fifthGain = ctx.createGain();
    fifthGain.gain.value = 0.05;
    fifth.connect(fifthGain).connect(master);
    fifth.start();

    // Bell rings — periodic
    const bell = (freq: number, delay: number) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0;
      g.gain.setValueAtTime(0, ctx.currentTime + delay);
      g.gain.linearRampToValueAtTime(0.25, ctx.currentTime + delay + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 3.5);
      o.connect(g).connect(master);
      o.start(ctx.currentTime + delay);
      o.stop(ctx.currentTime + delay + 4);
    };
    const bellInterval = setInterval(() => {
      bell(880, 0);
      bell(1320, 0.12);
    }, 6000);
    bell(880, 1);
    bell(1320, 1.15);

    return () => {
      clearInterval(bellInterval);
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1);
        setTimeout(() => ctx.close(), 1200);
      } catch {
        /* noop */
      }
    };
  }, [enabled]);
}

function Sparkles({ count = 40 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: (i * 53) % 100,
        top: (i * 37) % 100,
        size: 2 + ((i * 7) % 5),
        dur: 2 + ((i * 11) % 30) / 10,
        delay: ((i * 13) % 30) / 10,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p, i) => (
        <span
          key={i}
          className="animate-twinkle absolute rounded-full bg-[oklch(0.95_0.1_88)]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px #ffd86a, 0 0 18px #d4a850",
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function LightRays() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 origin-top"
          style={{
            width: "12vw",
            height: "140vh",
            transform: `translate(-50%, -10%) rotate(${(i - 4) * 9}deg)`,
            background:
              "linear-gradient(to bottom, rgba(255,224,150,0.35), rgba(255,200,90,0.05) 50%, transparent 80%)",
            filter: "blur(8px)",
          }}
        />
      ))}
    </div>
  );
}

function Smoke() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="animate-smoke absolute bottom-0 rounded-full"
          style={{
            left: `${(i * 18 + 5) % 95}%`,
            width: 320,
            height: 320,
            background:
              "radial-gradient(circle, rgba(255,230,180,0.25), transparent 70%)",
            filter: "blur(28px)",
            animationDelay: `-${i * 1.4}s`,
            animationDuration: `${8 + i}s`,
          }}
        />
      ))}
    </div>
  );
}

function Fireworks() {
  const bursts = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        left: 10 + ((i * 37) % 80),
        top: 5 + ((i * 19) % 35),
        delay: (i * 0.4) % 4,
        color: ["#ffd86a", "#ff6a3a", "#ffe9a8", "#ff3a6a"][i % 4],
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0">
      {bursts.map((b, i) => (
        <div
          key={i}
          className="absolute h-3 w-3 rounded-full"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            background: b.color,
            boxShadow: `0 0 30px ${b.color}, 0 0 60px ${b.color}`,
            animation: `fireworkBurst 2.4s ease-out ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Petal({ delay, left, size }: { delay: number; left: number; size: number }) {
  return (
    <img
      src={jasmine}
      alt=""
      aria-hidden
      className="animate-floatUp absolute"
      style={{
        left: `${left}%`,
        width: size,
        height: size,
        animationDuration: `${14 + (left % 8)}s`,
        animationDelay: `-${delay}s`,
        filter: "drop-shadow(0 0 6px rgba(255,230,150,0.7))",
      }}
    />
  );
}

export function TempleEntrance({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<Phase>("dawn");
  const [musicOn, setMusicOn] = useState(false);
  useAmbientMusic(musicOn);

  // dawn → scene auto transition
  useEffect(() => {
    const t = setTimeout(() => setPhase("scene"), 2200);
    return () => clearTimeout(t);
  }, []);

  const handleEnter = () => {
    if (!musicOn) setMusicOn(true);
    setPhase("opening");
    setTimeout(() => setPhase("reveal"), 3200);
    setTimeout(() => onEnter(), 11000);
  };

  const sceneVisible = phase !== "dawn";
  const opening = phase === "opening" || phase === "reveal";
  const reveal = phase === "reveal";

  return (
    <AnimatePresence>
      <motion.div
        key="entrance"
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 1 }}
        className="fixed inset-0 z-[100] overflow-hidden bg-black"
      >
        {/* Sunrise sky / temple backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: sceneVisible ? 1 : 0, scale: reveal ? 1.3 : sceneVisible ? 1.05 : 1.15 }}
          transition={{ duration: 2.6, ease: "easeOut" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${palaceTemple})`,
            backgroundSize: "cover",
            backgroundPosition: "center 35%",
          }}
        />
        {/* Color wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(255,210,120,0.35), transparent 55%), linear-gradient(to bottom, rgba(10,4,2,0.4) 0%, rgba(10,4,2,0) 30%, rgba(10,4,2,0.7) 100%)",
          }}
        />

        <LightRays />
        <Smoke />
        <Sparkles />

        {/* Floating jasmine petals */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 22 }).map((_, i) => (
            <Petal key={i} delay={(i * 1.3) % 18} left={(i * 97) % 100} size={16 + ((i * 11) % 28)} />
          ))}
        </div>

        {/* Rangoli on floor */}
        <motion.img
          src={rangoli}
          alt=""
          aria-hidden
          initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
          animate={
            sceneVisible
              ? { opacity: reveal ? 0 : 0.85, scale: 1, rotate: 0 }
              : { opacity: 0, scale: 0.6 }
          }
          transition={{ duration: 1.8, delay: 0.6, ease: "easeOut" }}
          className="absolute left-1/2 bottom-[-12vh] w-[120vw] max-w-[900px] -translate-x-1/2"
          style={{
            transform: "translateX(-50%) perspective(900px) rotateX(70deg)",
            filter: "drop-shadow(0 0 40px rgba(255,180,80,0.6))",
            mixBlendMode: "screen",
          }}
        />

        {/* Doors — split open */}
        <div className="absolute inset-x-0 top-[18%] bottom-[22%] flex items-stretch justify-center pointer-events-none">
          <div className="relative h-full w-[min(80vw,560px)]">
            <motion.div
              initial={{ x: 0 }}
              animate={opening ? { x: "-110%", rotateY: -25 } : { x: 0 }}
              transition={{ duration: 2.2, ease: [0.7, 0, 0.3, 1] }}
              className="absolute inset-y-0 left-0 w-1/2 origin-left overflow-hidden rounded-l-md"
              style={{
                background:
                  "linear-gradient(135deg,#5a2a10,#c98a3a 35%,#f5e6a8 55%,#b8862e 70%,#3a1d08)",
                boxShadow: "inset -10px 0 30px rgba(0,0,0,0.6), 0 30px 80px rgba(0,0,0,0.6)",
              }}
            >
              <div
                className="absolute inset-2 rounded-l-md border border-[#f5e6a8]/40"
                style={{
                  background:
                    "repeating-linear-gradient(45deg, transparent 0 18px, rgba(255,240,180,0.08) 18px 19px), radial-gradient(circle at 70% 50%, rgba(255,230,150,0.25), transparent 60%)",
                }}
              />
            </motion.div>
            <motion.div
              initial={{ x: 0 }}
              animate={opening ? { x: "110%", rotateY: 25 } : { x: 0 }}
              transition={{ duration: 2.2, ease: [0.7, 0, 0.3, 1] }}
              className="absolute inset-y-0 right-0 w-1/2 origin-right overflow-hidden rounded-r-md"
              style={{
                background:
                  "linear-gradient(225deg,#5a2a10,#c98a3a 35%,#f5e6a8 55%,#b8862e 70%,#3a1d08)",
                boxShadow: "inset 10px 0 30px rgba(0,0,0,0.6), 0 30px 80px rgba(0,0,0,0.6)",
              }}
            >
              <div
                className="absolute inset-2 rounded-r-md border border-[#f5e6a8]/40"
                style={{
                  background:
                    "repeating-linear-gradient(-45deg, transparent 0 18px, rgba(255,240,180,0.08) 18px 19px), radial-gradient(circle at 30% 50%, rgba(255,230,150,0.25), transparent 60%)",
                }}
              />
            </motion.div>

            {/* Inner divine light */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={opening ? { opacity: 1, scale: 1.6 } : { opacity: 0, scale: 0.4 }}
              transition={{ duration: 2.4, ease: "easeOut" }}
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at center, #fff7c2 0%, #ffd86a 30%, rgba(212,168,80,0.4) 55%, transparent 75%)",
                filter: "blur(20px)",
              }}
            />
          </div>
        </div>

        {/* Bride & Groom characters */}
        <motion.img
          src={groom}
          alt="Groom"
          initial={{ opacity: 0, x: -120, y: 30 }}
          animate={
            sceneVisible
              ? { opacity: reveal ? 0 : 1, x: 0, y: 0 }
              : { opacity: 0, x: -120 }
          }
          transition={{ duration: 1.8, delay: 1.2, ease: "easeOut" }}
          className="animate-sway absolute bottom-0 left-0 h-[58vh] max-h-[620px] w-auto select-none pointer-events-none"
          style={{
            filter:
              "drop-shadow(0 30px 40px rgba(0,0,0,0.7)) drop-shadow(0 0 30px rgba(255,210,120,0.4))",
          }}
        />
        <motion.img
          src={bride}
          alt="Bride"
          initial={{ opacity: 0, x: 120, y: 30 }}
          animate={
            sceneVisible
              ? { opacity: reveal ? 0 : 1, x: 0, y: 0 }
              : { opacity: 0, x: 120 }
          }
          transition={{ duration: 1.8, delay: 1.2, ease: "easeOut" }}
          className="animate-sway absolute bottom-0 right-0 h-[58vh] max-h-[620px] w-auto select-none pointer-events-none"
          style={{
            filter:
              "drop-shadow(0 30px 40px rgba(0,0,0,0.7)) drop-shadow(0 0 30px rgba(255,120,150,0.35))",
            animationDelay: "-1.5s",
          }}
        />

        {/* Reveal: names + fireworks */}
        <AnimatePresence>
          {reveal && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
            >
              <Fireworks />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="font-tamil text-base sm:text-xl text-[oklch(0.92_0.08_88)]/80 mb-2"
              >
                வாழ்த்துக்கள்
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.05em" }}
                transition={{ delay: 0.8, duration: 3.2, ease: "easeOut" }}
                className="font-display text-5xl sm:text-7xl text-gold-gradient drop-shadow-[0_0_30px_rgba(255,210,120,0.6)]"
              >
                {COUPLE.groom}
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.4, duration: 1.4 }}
                className="relative my-3 h-10 w-10"
              >
                <div className="animate-ringSpin absolute inset-0 rounded-full border-2 border-[#f5e6a8] shadow-[0_0_25px_#ffd86a]" />
                <div
                  className="absolute inset-1 rounded-full border-2 border-[#d4a850]"
                  style={{ animation: "ringSpin 7s linear infinite reverse" }}
                />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.05em" }}
                transition={{ delay: 3.2, duration: 3.2, ease: "easeOut" }}
                className="font-display text-5xl sm:text-7xl text-gold-gradient drop-shadow-[0_0_30px_rgba(255,210,120,0.6)]"
              >
                {COUPLE.bride}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5.4, duration: 1.8 }}
                className="font-script text-4xl sm:text-5xl text-[#ffd86a] mt-4"
              >
                Welcome to our Wedding Celebration
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 7, duration: 1.4 }}
                className="font-display tracking-[0.5em] text-xs sm:text-sm text-[oklch(0.92_0.08_88)]/80 mt-4"
              >
                SAVE THE DATE · 14 · 02 · 2026
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Foreground content (pre-open) */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              key="cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: sceneVisible ? 1 : 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
              className="absolute inset-x-0 top-[8%] z-30 flex flex-col items-center px-6 text-center"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 0.8 }}
                className="font-tamil text-lg sm:text-2xl font-bold text-[#fff6c2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] mb-2"
              >
                ஓம் கணேசாய நமஃ
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6, delay: 1.0 }}
                className="font-tamil text-sm sm:text-base font-semibold text-[#ffe9a8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] leading-relaxed max-w-xl"
              >
                தத் ஸவிதுர் வரேண்யம் <br />
                பர்கோ தேவஸ்ய தீமஹி <br />
                தியோ யோ ந: ப்ரசோதயாத்
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 1.4 }}
                className="font-serif italic text-[#ffeec2] text-xs sm:text-sm max-w-md mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
              >
                "Where two souls meet, the divine smiles."
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              key="cta-btn"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: sceneVisible ? 1 : 0, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 1.2, delay: 1.6 }}
              className="absolute inset-x-0 bottom-8 z-30 flex flex-col items-center"
            >
              <div className="mb-5 flex gap-10">
                <Diya />
                <Diya />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleEnter}
                className="group relative font-display font-extrabold tracking-[0.4em] text-sm sm:text-base px-12 py-5 border-gold glow-gold rounded-sm text-white backdrop-blur-md"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(80,30,10,0.85), rgba(30,10,4,0.9))",
                  boxShadow:
                    "0 0 60px rgba(255,210,120,0.6), inset 0 0 25px rgba(255,210,120,0.25)",
                  textShadow:
                    "0 2px 12px rgba(0,0,0,0.95), 0 0 18px rgba(255,210,120,0.7)",
                }}
              >
                <span className="shimmer-gold">TAP TO ENTER</span>
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 30%, rgba(255,240,180,0.25) 50%, transparent 70%)",
                  }}
                />
              </motion.button>
              <p className="mt-3 text-[11px] tracking-[0.35em] text-[#ffe9a8] font-display font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                MUSIC WILL PLAY · TAP TO BEGIN
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final white-out before unmount */}
        <AnimatePresence>
          {reveal && (
            <motion.div
              key="whiteout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 6.5, duration: 2.5 }}
              className="absolute inset-0 z-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,240,180,1) 0%, rgba(255,210,120,0.6) 40%, transparent 80%)",
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}