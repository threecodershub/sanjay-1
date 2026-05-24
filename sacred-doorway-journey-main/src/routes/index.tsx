import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import couple1 from "@/assets/couple-1.jpg";
import couple2 from "@/assets/couple-2.jpg";
import couple3 from "@/assets/couple-3.jpg";
import couple4 from "@/assets/couple-4.jpg";
import couple5 from "@/assets/couple-5.jpg";
import groomReal from "@/assets/groom-real.jpg";
import bridePortrait from "@/assets/bride-portrait.jpg";
import kolam from "@/assets/kolam.png";
import mandapam from "@/assets/mandapam.jpg";
import venue from "@/assets/venue.jpg";
import { TempleEntrance } from "@/components/wedding/TempleEntrance";
import { Petals } from "@/components/wedding/Petals";
import { Countdown } from "@/components/wedding/Countdown";
import { Ornament } from "@/components/wedding/Ornament";
import { SectionHeading } from "@/components/wedding/SectionHeading";
import { Diya } from "@/components/wedding/Diya";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arjun & Meera — A Sacred Tamil Wedding Celebration" },
      {
        name: "description",
        content:
          "Join us for the cinematic wedding celebration of Arjun & Meera. Sacred rituals, royal mandapam, and a journey of two souls becoming one.",
      },
      { property: "og:title", content: "Arjun & Meera — A Sacred Tamil Wedding Celebration" },
      {
        property: "og:description",
        content: "A cinematic Tamil wedding invitation — enter the celebration.",
      },
    ],
  }),
  component: Index,
});

const WEDDING_DATE = new Date("2026-07-02T07:30:00+05:30");

const story = [
  { year: "2019", title: "First Meeting", text: "A chance encounter at Marina Beach — two strangers, one shared sunrise." },
  { year: "2020", title: "Friendship", text: "Late-night calls, filter coffee, and dreams whispered across cities." },
  { year: "2022", title: "The Proposal", text: "On a rooftop in Pondicherry, beneath a sky full of stars and jasmine." },
  { year: "2024", title: "Engagement", text: "Blessed by family at the Kapaleeshwarar temple, under sacred lamps." },
  { year: "2026", title: "Forever", text: "Becoming one before the sacred fire, with the blessings of our loved ones." },
];

const events = [
  { name: "Nichayathartham", tamil: "நிச்சயதார்த்தம்", date: "Jun 28, 2026", time: "10:00 AM", venue: "Family Home, Chennai", dress: "Traditional" },
  { name: "Mehendi", tamil: "மருதாணி", date: "Jun 30, 2026", time: "4:00 PM", venue: "Garden Lawn, ITC Grand Chola", dress: "Festive Green & Yellow" },
  { name: "Reception", tamil: "வரவேற்பு", date: "Jul 1, 2026", time: "7:00 PM", venue: "Crystal Ballroom, ITC Grand Chola", dress: "Black Tie / Sherwani" },
  { name: "Muhurtham", tamil: "முகூர்த்தம்", date: "Jul 2, 2026", time: "7:30 AM", venue: "Sri Parthasarathy Mandapam", dress: "Traditional Silk" },
  { name: "Wedding Lunch", tamil: "சாப்பாடு", date: "Jul 2, 2026", time: "12:30 PM", venue: "Sri Parthasarathy Mandapam", dress: "Traditional" },
];

function Index() {
  const [entered, setEntered] = useState(false);
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {!entered && <TempleEntrance onEnter={() => setEntered(true)} />}
      {entered && (
        <>
          <Petals />
          <Hero />
          <Couple />
          <Story />
          <Events />
          <Muhurtham />
          <Venue />
          <Family />
          <Gallery />
          <RSVP />
          <Footer />
        </>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <img
        src={kolam}
        alt=""
        aria-hidden
        className="absolute top-8 left-1/2 -translate-x-1/2 w-[600px] max-w-[90vw] opacity-15 pointer-events-none"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="font-tamil text-lg sm:text-xl text-[oklch(0.88_0.1_88)]/80 mb-6 relative"
      >
        சுபமங்கள கல்யாணம்
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.4 }}
        className="relative"
      >
        <h1 className="font-script text-6xl sm:text-9xl leading-none shimmer-gold">Arjun</h1>
        <div className="flex items-center justify-center gap-4 my-2">
          <span className="ornament-divider w-20" />
          <span className="font-display text-2xl sm:text-3xl text-[oklch(0.78_0.14_82)]">&</span>
          <span className="ornament-divider w-20" />
        </div>
        <h1 className="font-script text-6xl sm:text-9xl leading-none shimmer-gold">Meera</h1>
      </motion.div>

      <Ornament className="mt-10 mb-8" />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="font-serif italic text-[oklch(0.86_0.05_78)] text-lg max-w-xl"
      >
        Together with our families, we joyfully invite you to witness the sacred union of two souls.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="mt-10 mb-12"
      >
        <p className="font-display tracking-[0.4em] text-xs text-[oklch(0.78_0.05_80)] mb-2">
          MUHURTHAM
        </p>
        <p className="font-display text-2xl sm:text-3xl text-gold-gradient">
          02 · 07 · 2026  ·  07:30 AM
        </p>
      </motion.div>

      <Countdown target={WEDDING_DATE} />

      <div className="mt-16 flex gap-12 sm:gap-20">
        <Diya />
        <Diya />
        <Diya />
      </div>
    </section>
  );
}

const couple = [
  {
    role: "THE GROOM",
    tamil: "மணமகன்",
    name: "Arjun Raghavan",
    image: groomReal,
    accent: "from-[oklch(0.78_0.14_82)] to-[oklch(0.55_0.18_28)]",
    bio: "Son of Mr. & Mrs. Raghavan Sastri. A devoted soul who finds magic in algorithms and the ragas of Carnatic music.",
    education: [
      { degree: "M.S. Computer Science", school: "Stanford University", year: "2021" },
      { degree: "B.Tech, Information Technology", school: "IIT Madras", year: "2019" },
      { degree: "Senior Secondary", school: "DAV Boys, Chennai", year: "2015" },
    ],
    work: "Senior Software Engineer · Google, Bengaluru",
  },
  {
    role: "THE BRIDE",
    tamil: "மணமகள்",
    name: "Meera Krishnan",
    image: bridePortrait,
    accent: "from-[oklch(0.78_0.14_82)] to-[oklch(0.6_0.2_350)]",
    bio: "Daughter of Mr. & Mrs. Krishnan Iyer. A gentle storyteller, classical dancer, and the keeper of every family memory.",
    education: [
      { degree: "M.B.A. Marketing", school: "IIM Bangalore", year: "2022" },
      { degree: "B.A. Economics (Hons.)", school: "Stella Maris College, Chennai", year: "2020" },
      { degree: "Senior Secondary", school: "Church Park, Chennai", year: "2016" },
    ],
    work: "Brand Strategy Lead · Tata Consumer Products, Chennai",
  },
];

function Couple() {
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="MEET THE COUPLE"
        tamil="மணமக்கள் அறிமுகம்"
        title="Two Souls, One Story"
        subtitle="Born in different cities, raised on the same prayers — meet the ones whose hands will join before the sacred fire."
      />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {couple.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.15 }}
            className="relative border-gold rounded-sm bg-black/30 backdrop-blur-sm overflow-hidden group"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                width={768}
                height={960}
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${p.accent} opacity-25 mix-blend-overlay`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <p className="font-tamil text-sm text-[oklch(0.78_0.14_82)] mb-1">{p.tamil}</p>
                <p className="font-display tracking-[0.4em] text-[10px] text-[oklch(0.78_0.05_80)] mb-2">
                  {p.role}
                </p>
                <h3 className="font-script text-5xl shimmer-gold leading-none">{p.name}</h3>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <p className="font-serif italic text-[oklch(0.88_0.05_85)]/85 text-center">
                {p.bio}
              </p>
              <Ornament />
              <div>
                <p className="font-display tracking-[0.3em] text-[10px] text-[oklch(0.78_0.14_82)] mb-4 text-center">
                  EDUCATION
                </p>
                <ul className="space-y-3">
                  {p.education.map((e) => (
                    <li
                      key={e.degree}
                      className="flex items-start gap-3 font-serif text-[oklch(0.88_0.05_85)]/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.14_82)] shrink-0 shadow-[0_0_10px_oklch(0.78_0.14_82)]" />
                      <span className="flex-1">
                        <span className="block text-[oklch(0.92_0.05_85)]">{e.degree}</span>
                        <span className="block text-sm italic text-[oklch(0.86_0.05_78)]/75">
                          {e.school} · {e.year}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center">
                <p className="font-display tracking-[0.3em] text-[10px] text-[oklch(0.78_0.14_82)] mb-2">
                  PRESENTLY
                </p>
                <p className="font-serif text-[oklch(0.92_0.05_85)]">{p.work}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="OUR JOURNEY"
        tamil="எங்கள் கதை"
        title="A Love Story"
        subtitle="Every great love story begins with a single moment. Here is ours."
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[oklch(0.78_0.14_82_/_0.4)] to-transparent hidden md:block" />
        {story.map((s, i) => (
          <motion.div
            key={s.year}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className={`relative md:grid md:grid-cols-2 gap-12 mb-16 items-center ${
              i % 2 === 1 ? "md:[direction:rtl]" : ""
            }`}
          >
            <div className={`${i % 2 === 1 ? "md:[direction:ltr] md:text-right" : ""}`}>
              <p className="font-display tracking-[0.3em] text-sm text-[oklch(0.78_0.14_82)] mb-2">
                {s.year}
              </p>
              <h3 className="font-display text-3xl text-gold-gradient mb-3">{s.title}</h3>
              <p className="font-serif italic text-[oklch(0.86_0.05_78)]/85 text-lg">{s.text}</p>
            </div>
            <div className="hidden md:flex md:[direction:ltr] justify-center">
              <div className="w-3 h-3 rounded-full bg-[oklch(0.78_0.14_82)] shadow-[0_0_20px_oklch(0.78_0.14_82)]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Events() {
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="THE CELEBRATIONS"
        tamil="கொண்டாட்டங்கள்"
        title="Wedding Events"
        subtitle="Five sacred chapters of our union — we hope you will be part of each one."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {events.map((e, i) => (
          <motion.div
            key={e.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative border-gold rounded-sm bg-black/30 backdrop-blur-sm p-8 overflow-hidden"
          >
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[oklch(0.78_0.14_82)] to-transparent" />
            <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-[oklch(0.78_0.14_82)] to-transparent" />
            <p className="font-tamil text-sm text-[oklch(0.78_0.14_82)] mb-1">{e.tamil}</p>
            <h3 className="font-display text-2xl text-gold-gradient mb-4">{e.name}</h3>
            <div className="space-y-2 font-serif text-[oklch(0.88_0.05_85)]/85">
              <p><span className="text-[oklch(0.78_0.14_82)]">When · </span>{e.date} · {e.time}</p>
              <p><span className="text-[oklch(0.78_0.14_82)]">Where · </span>{e.venue}</p>
              <p><span className="text-[oklch(0.78_0.14_82)]">Attire · </span>{e.dress}</p>
            </div>
            <button className="mt-6 font-display text-xs tracking-[0.3em] text-[oklch(0.78_0.14_82)] hover:text-[oklch(0.9_0.1_85)] transition-colors">
              + ADD TO CALENDAR
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Muhurtham() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `linear-gradient(to bottom, oklch(0.14 0.035 25) 0%, oklch(0.14 0.035 25 / 0.4) 30%, oklch(0.14 0.035 25 / 0.4) 70%, oklch(0.14 0.035 25) 100%), url(${mandapam})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-tamil text-xl text-[oklch(0.88_0.1_88)] mb-4">
          மங்கள முகூர்த்தம்
        </p>
        <h2 className="font-display text-5xl sm:text-7xl text-gold-gradient mb-8">
          The Sacred Muhurtham
        </h2>
        <Ornament className="mb-8" />
        <p className="font-serif italic text-xl text-[oklch(0.92_0.05_85)]/90 leading-relaxed mb-12">
          "तत् सवितुर्वरेण्यं भर्गो देवस्य धीमहि<br />
          धियो यो नः प्रचोदयात्"
        </p>
        <div className="border-gold rounded-sm bg-black/40 backdrop-blur-md inline-block px-12 py-8 glow-gold">
          <p className="font-display tracking-[0.3em] text-xs text-[oklch(0.78_0.05_80)] mb-3">
            AUSPICIOUS TIME
          </p>
          <p className="font-display text-3xl sm:text-4xl text-gold-gradient mb-2">
            07:30 AM — 08:18 AM
          </p>
          <p className="font-serif italic text-[oklch(0.86_0.05_78)]">
            Thursday, 2nd July 2026  ·  Magha Nakshatram
          </p>
        </div>
        <div className="mt-12 flex justify-center gap-8 sm:gap-16">
          <Diya /><Diya /><Diya /><Diya />
        </div>
      </div>
    </section>
  );
}

function Venue() {
  return (
    <section className="relative py-24 px-6">
      <SectionHeading eyebrow="THE PLACE" tamil="இடம்" title="Venue" />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-sm overflow-hidden border-gold glow-gold"
        >
          <img src={venue} alt="Sri Parthasarathy Mandapam" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-6">
            <p className="font-display text-2xl text-gold-gradient">Sri Parthasarathy Mandapam</p>
            <p className="font-serif italic text-[oklch(0.88_0.05_85)]/85 text-sm">Triplicane, Chennai</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border-gold rounded-sm bg-black/30 backdrop-blur-sm p-8 flex flex-col justify-center"
        >
          <div className="space-y-5 font-serif text-[oklch(0.88_0.05_85)]/85">
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-[oklch(0.78_0.14_82)] mb-1">ADDRESS</p>
              <p>No. 42, Singarachari Street, Triplicane, Chennai 600005</p>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-[oklch(0.78_0.14_82)] mb-1">LANDMARK</p>
              <p>Opposite Sri Parthasarathy Temple</p>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-[oklch(0.78_0.14_82)] mb-1">PARKING</p>
              <p>Valet parking available · 200+ slots</p>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-[oklch(0.78_0.14_82)] mb-1">TRAVEL COORDINATOR</p>
              <p>Mr. Ramesh · +91 98400 12345</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="font-display tracking-[0.3em] text-xs px-6 py-3 border-gold bg-[oklch(0.78_0.14_82)]/10 hover:bg-[oklch(0.78_0.14_82)]/25 text-[oklch(0.92_0.05_85)] transition-all rounded-sm"
            >
              GET DIRECTIONS →
            </a>
            <button className="font-display tracking-[0.3em] text-xs px-6 py-3 border-gold text-[oklch(0.92_0.05_85)] hover:bg-[oklch(0.78_0.14_82)]/10 transition-all rounded-sm">
              ACCOMMODATION
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Family() {
  const sides = [
    {
      side: "Bride's Family",
      tamil: "மணமகள் வீட்டார்",
      parents: "Mr. & Mrs. Krishnan Iyer",
      grand: "Late Sri Subramanian Iyer  ·  Smt. Lakshmi Iyer",
      blessing: "Daughter of our hearts, may your path be lit with jasmine and joy.",
    },
    {
      side: "Groom's Family",
      tamil: "மணமகன் வீட்டார்",
      parents: "Mr. & Mrs. Raghavan Sastri",
      grand: "Sri Venkatraman Sastri  ·  Smt. Saraswathi Sastri",
      blessing: "May Lord Ganesha walk before you and the divine light follow always.",
    },
  ];
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="WITH BLESSINGS FROM"
        tamil="ஆசீர்வாதம்"
        title="Our Families"
      />
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {sides.map((s) => (
          <motion.div
            key={s.side}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative border-gold rounded-sm bg-black/30 backdrop-blur-sm p-10 text-center"
          >
            <div className="flex justify-center mb-4"><Diya /></div>
            <p className="font-tamil text-sm text-[oklch(0.78_0.14_82)] mb-1">{s.tamil}</p>
            <h3 className="font-display text-2xl text-gold-gradient mb-6">{s.side}</h3>
            <div className="space-y-3 font-serif text-[oklch(0.88_0.05_85)]/85">
              <p className="text-lg">{s.parents}</p>
              <p className="text-sm italic">{s.grand}</p>
            </div>
            <Ornament className="my-6" />
            <p className="font-serif italic text-[oklch(0.92_0.05_85)]/85">"{s.blessing}"</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const photos = [couple1, couple2, couple3, couple4, couple5, couple1];
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="MEMORIES"
        tamil="நினைவுகள்"
        title="Moments Together"
        subtitle="A glimpse of our journey, captured in light."
      />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            className={`relative overflow-hidden rounded-sm border-gold group ${
              i % 5 === 0 ? "md:row-span-2 aspect-[3/4] md:aspect-[3/5]" : "aspect-square"
            }`}
          >
            <img src={p} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function RSVP() {
  const [sent, setSent] = useState(false);
  return (
    <section className="relative py-24 px-6">
      <SectionHeading
        eyebrow="GRACE US WITH YOUR PRESENCE"
        tamil="வருகை தாருங்கள்"
        title="RSVP"
      />
      <motion.form
        onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto border-gold rounded-sm bg-black/40 backdrop-blur-md p-8 sm:p-12 glow-gold"
      >
        {sent ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🪔</div>
            <h3 className="font-display text-3xl text-gold-gradient mb-3">Thank You</h3>
            <p className="font-serif italic text-[oklch(0.9_0.05_85)]/85">
              Your presence is our greatest blessing. We look forward to celebrating with you.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <Field label="Your Name">
              <input required className="rsvp-input" placeholder="As it should appear on the guest list" />
            </Field>
            <Field label="Attendance">
              <select required className="rsvp-input">
                <option value="">Will you be joining us?</option>
                <option>Joyfully accept</option>
                <option>Regretfully decline</option>
              </select>
            </Field>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Guests">
                <input type="number" min={1} defaultValue={1} className="rsvp-input" />
              </Field>
              <Field label="Meal Preference">
                <select className="rsvp-input">
                  <option>Traditional South Indian</option>
                  <option>North Indian</option>
                  <option>Jain</option>
                </select>
              </Field>
            </div>
            <Field label="Need Accommodation?">
              <select className="rsvp-input">
                <option>No, thank you</option>
                <option>Yes, please</option>
              </select>
            </Field>
            <Field label="A Message for the Couple">
              <textarea rows={3} className="rsvp-input resize-none" placeholder="Your blessings mean the world to us..." />
            </Field>
            <button
              type="submit"
              className="w-full font-display tracking-[0.3em] text-sm py-4 bg-gradient-to-r from-[#b8862e] via-[#f5e6a8] to-[#b8862e] text-[oklch(0.18_0.05_22)] hover:opacity-90 transition-opacity rounded-sm"
            >
              SEND OUR BLESSING
            </button>
          </div>
        )}
      </motion.form>
      <style>{`
        .rsvp-input {
          width: 100%;
          background: rgba(0,0,0,0.4);
          border: 1px solid oklch(0.78 0.14 82 / 0.3);
          color: oklch(0.95 0.05 85);
          padding: 0.85rem 1rem;
          font-family: var(--font-serif);
          border-radius: 2px;
          outline: none;
          transition: all 0.3s;
        }
        .rsvp-input:focus {
          border-color: oklch(0.78 0.14 82 / 0.7);
          box-shadow: 0 0 0 3px oklch(0.78 0.14 82 / 0.15);
        }
        .rsvp-input::placeholder { color: oklch(0.7 0.05 80 / 0.5); }
        select.rsvp-input option { background: oklch(0.18 0.05 22); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-display tracking-[0.3em] text-xs text-[oklch(0.78_0.14_82)] mb-2 block">
        {label.toUpperCase()}
      </span>
      {children}
    </label>
  );
}

function Footer() {
  return (
    <footer className="relative py-32 px-6 text-center overflow-hidden">
      <img src={kolam} alt="" aria-hidden className="absolute left-1/2 top-10 -translate-x-1/2 w-[500px] max-w-[90vw] opacity-10 pointer-events-none" />
      <Ornament className="mb-10" />
      <p className="font-tamil text-lg text-[oklch(0.88_0.1_88)]/80 mb-4">நன்றி</p>
      <h2 className="font-display text-4xl sm:text-5xl text-gold-gradient mb-6">
        With Gratitude
      </h2>
      <p className="font-serif italic text-[oklch(0.88_0.05_85)]/80 max-w-xl mx-auto mb-10">
        Your love, your blessings, and your presence — that is the wedding gift we cherish most.
      </p>
      <h3 className="font-script text-6xl sm:text-7xl shimmer-gold mb-2">Arjun & Meera</h3>
      <p className="font-display tracking-[0.4em] text-xs text-[oklch(0.78_0.05_80)] mb-12">
        02 · JULY · 2026
      </p>
      <div className="flex justify-center gap-10">
        <Diya /><Diya /><Diya /><Diya /><Diya />
      </div>
      <p className="mt-16 font-serif italic text-[oklch(0.88_0.05_85)]/50 text-sm">
        "May the divine light guide our union forever."
      </p>
    </footer>
  );
}
