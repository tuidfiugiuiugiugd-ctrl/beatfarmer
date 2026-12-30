import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";

/* ───────────── EDIT YOUR STUDIO DETAILS HERE ───────────── */
const STUDIO = {
  name: "STUDIO 88",
  tagline: "Where your sound becomes a record.",
  mapUrl: "https://maps.app.goo.gl/m6Qt7xtWBWKabSAdA",
  phone: "+1 (555) 000-8888",
  email: "hello@studio88.com",
  address: "Open the map for exact location & directions",
  instagram: "#",
  hours: [
    ["Mon – Fri", "10:00 – 23:00"],
    ["Saturday", "11:00 – 02:00"],
    ["Sunday", "By appointment"],
  ],
};
/* ───────────────────────────────────────────────────────── */

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Equalizer({ bars = 24, className = "" }: { bars?: number; className?: string }) {
  return (
    <div className={`flex items-end gap-[3px] ${className}`} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="eq-bar block w-full rounded-full bg-gradient-to-t from-neon via-violet to-cyan"
          style={{
            height: "100%",
            animationDelay: `${(i * 137) % 900}ms`,
            animationDuration: `${0.8 + ((i * 53) % 10) / 10}s`,
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-cyan">{kicker}</p>
      <h2 className="font-display text-6xl leading-[0.9] sm:text-7xl">{title}</h2>
      {sub && <p className="mt-5 text-lg text-white/60">{sub}</p>}
    </Reveal>
  );
}

/* ───────────── NAV ───────────── */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["Services", "#services"],
    ["Rooms", "#rooms"],
    ["Gear", "#gear"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open ? "bg-ink/85 backdrop-blur-xl border-b border-white/10" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-neon to-violet">
            <span className="h-2 w-2 rounded-full bg-ink" />
          </span>
          <span className="font-display text-3xl tracking-wider">{STUDIO.name}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="font-mono text-xs uppercase tracking-widest text-white/70 transition hover:text-neon">
              {l}
            </a>
          ))}
          <a
            href="#book"
            className="rounded-full bg-neon px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(255,46,147,.5)] transition hover:scale-105"
          >
            Book a session
          </a>
        </nav>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-1 px-5 pb-6 md:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 font-display text-3xl tracking-wider">
              {l}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-neon py-3 text-center font-mono text-sm font-bold uppercase tracking-widest">
            Book a session
          </a>
        </div>
      )}
    </header>
  );
}

/* ───────────── HERO ───────────── */
function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <img src="./images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      <div className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-neon/25 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan/20 blur-[140px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur">
            <span className="rec-dot h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
            <span className="font-mono text-xs uppercase tracking-[0.3em]">Now recording · Taking bookings</span>
          </div>
          <h1 className="font-display text-[5.5rem] leading-[0.82] sm:text-[9rem] lg:text-[11rem]">
            <span className="block">{STUDIO.name.split(" ")[0]}</span>
            <span className="text-gradient block">{STUDIO.name.split(" ").slice(1).join(" ") || "STUDIO"}</span>
          </h1>
          <p className="mt-8 max-w-xl text-xl text-white/75 sm:text-2xl">
            {STUDIO.tagline} Professional recording, mixing, mastering and production — in a room built for artists.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#book"
              className="rounded-full bg-gradient-to-r from-neon to-violet px-8 py-4 font-mono text-sm font-bold uppercase tracking-widest shadow-[0_0_40px_rgba(255,46,147,.45)] transition hover:scale-105"
            >
              ● Book a session
            </a>
            <a
              href={STUDIO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-8 py-4 font-mono text-sm uppercase tracking-widest backdrop-blur transition hover:border-cyan hover:text-cyan"
            >
              ↗ Find us on map
            </a>
          </div>
        </div>

        {/* vinyl + equalizer */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <div className="float absolute inset-0">
            <div className="vinyl relative h-full w-full rounded-full bg-[repeating-radial-gradient(circle_at_center,#0b0a12_0px,#0b0a12_3px,#16141f_4px,#0b0a12_5px)] shadow-[0_0_80px_rgba(139,92,246,.45)] ring-1 ring-white/10">
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,.12),transparent_30%,transparent_50%,rgba(255,255,255,.1),transparent_80%)]" />
              <div className="absolute inset-[32%] grid place-items-center rounded-full bg-gradient-to-br from-neon via-violet to-cyan">
                <div className="h-4 w-4 rounded-full bg-ink" />
              </div>
            </div>
          </div>
          <Equalizer bars={14} className="absolute -bottom-6 left-1/2 h-24 w-64 -translate-x-1/2" />
        </div>
      </div>

      {/* bottom waveform */}
      <Equalizer bars={90} className="pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-30" />
    </section>
  );
}

/* ───────────── MARQUEE ───────────── */
function Marquee() {
  const words = ["RECORDING", "MIXING", "MASTERING", "PRODUCTION", "VOCALS", "PODCASTS", "REHEARSALS", "BEATS"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-gradient-to-r from-neon via-violet to-cyan py-4 -rotate-1 scale-[1.02]">
      <div className="marquee flex w-max whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="mx-6 font-display text-4xl tracking-wider text-ink">
            {w} <span className="mx-4">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── SERVICES ───────────── */
const services = [
  { icon: "🎙️", title: "Recording", text: "Vocals, bands, instruments & voice-over captured through top-tier mics and pre-amps.", tag: "01" },
  { icon: "🎚️", title: "Mixing", text: "Radio-ready mixes with analog warmth and modern punch. Unlimited revisions on request.", tag: "02" },
  { icon: "💿", title: "Mastering", text: "Final polish & loudness optimized for Spotify, Apple Music, YouTube and vinyl.", tag: "03" },
  { icon: "🎹", title: "Music Production", text: "From a rough idea to a finished track — beats, arrangement, sound design & composition.", tag: "04" },
  { icon: "🎧", title: "Podcast & Voice", text: "Crystal-clear dialogue recording, editing and sound design for creators and brands.", tag: "05" },
  { icon: "🎸", title: "Rehearsal Space", text: "Fully backlined, sound-treated room for bands to rehearse and write together.", tag: "06" },
];

function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-5 py-32">
      <SectionTitle
        kicker="// What we do"
        title={<>Every step of <span className="text-gradient">your track</span></>}
        sub="One roof, one team, one signature sound — from first note to final master."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 120}>
            <div className="glow-border group h-full rounded-3xl bg-white/[0.03] p-8 backdrop-blur transition hover:-translate-y-2 hover:bg-white/[0.06]">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-neon/25 to-cyan/20 text-3xl transition group-hover:scale-110 group-hover:rotate-6">
                  {s.icon}
                </span>
                <span className="font-mono text-sm text-white/30">{s.tag}</span>
              </div>
              <h3 className="font-display text-4xl tracking-wide">{s.title}</h3>
              <p className="mt-3 text-white/60">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── ROOMS ───────────── */
const rooms = [
  { name: "Live Room", size: "40 m²", desc: "Wide, naturally warm acoustics for drums, bands, strings and ensembles.", color: "from-neon/40" },
  { name: "Control Room", size: "28 m²", desc: "Mix with confidence on calibrated monitors in a precisely treated space.", color: "from-violet/40" },
  { name: "Vocal Booth", size: "9 m²", desc: "Dead-quiet isolation booth with a luxe mic locker for intimate takes.", color: "from-cyan/40" },
];

function Rooms() {
  return (
    <section id="rooms" className="relative overflow-hidden bg-gradient-to-b from-transparent via-violet/10 to-transparent py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle kicker="// The space" title={<>Rooms that <span className="text-gradient">sound</span> as good as they look</>} />
        <div className="grid gap-6 md:grid-cols-3">
          {rooms.map((r, i) => (
            <Reveal key={r.name} delay={i * 130}>
              <div className="group relative h-96 overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-8">
                <div className={`absolute inset-0 bg-gradient-to-t ${r.color} to-transparent opacity-70 transition group-hover:opacity-100`} />
                <Equalizer bars={20} className="absolute inset-x-8 top-8 h-24 opacity-40 transition group-hover:opacity-90" />
                <div className="relative flex h-full flex-col justify-end">
                  <span className="mb-3 w-fit rounded-full border border-white/30 px-3 py-1 font-mono text-xs">{r.size}</span>
                  <h3 className="font-display text-5xl">{r.name}</h3>
                  <p className="mt-2 text-white/70">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── GEAR + VU ───────────── */
function VuMeter() {
  return (
    <div className="relative mx-auto aspect-[5/3] w-full max-w-md rounded-3xl bg-gradient-to-b from-amber/90 to-amber/60 p-4 shadow-[0_0_80px_rgba(251,191,36,.25)]">
      <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#fde9a8] to-[#f5c64e] ring-4 ring-black/80">
        <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full">
          <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#1a1208" strokeWidth="1.5" />
          <path d="M140 38 A80 80 0 0 1 180 100" fill="none" stroke="#dc2626" strokeWidth="6" />
          {Array.from({ length: 11 }).map((_, i) => {
            const a = (-50 + i * 10) * (Math.PI / 180);
            const x1 = 100 + Math.sin(a) * 74, y1 = 108 - Math.cos(a) * 74;
            const x2 = 100 + Math.sin(a) * 82, y2 = 108 - Math.cos(a) * 82;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a1208" strokeWidth="1.5" />;
          })}
          <text x="100" y="82" textAnchor="middle" fontSize="12" fontFamily="Bebas Neue" fill="#1a1208" letterSpacing="3">VU</text>
          <g className="vu-needle" style={{ transformOrigin: "100px 108px" }}>
            <line x1="100" y1="108" x2="100" y2="34" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <circle cx="100" cy="108" r="6" fill="#111" />
        </svg>
      </div>
    </div>
  );
}

const gear = [
  ["Consoles & Interfaces", "SSL-style analog console · Universal Audio Apollo · Focusrite RedNet"],
  ["Microphones", "Neumann U87 · AKG C414 · Shure SM7B · Sennheiser MD421 · Royer ribbon"],
  ["Monitors & Headphones", "Genelec 8351 · Yamaha NS-10 · Focal Twin6 · Beyerdynamic DT-1990"],
  ["Instruments", "Yamaha grand piano · Fender & Gibson guitars · Nord synth · Pearl drum kit"],
  ["Software", "Pro Tools · Logic Pro · Ableton Live · Waves · FabFilter · Soundtoys"],
];

function Gear() {
  return (
    <section id="gear" className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-32 lg:grid-cols-2">
      <Reveal>
        <VuMeter />
        <p className="mt-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-white/40">Levels looking hot 🔥</p>
      </Reveal>
      <div>
        <SectionTitle kicker="// The gear" title={<>Pro tools. <span className="text-gradient">Pure tone.</span></>} sub="A hand-picked arsenal of classic and modern equipment (swap in your real list!)." />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {gear.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="group flex gap-5 py-5">
                <span className="font-mono text-sm text-neon">0{i + 1}</span>
                <div>
                  <h4 className="font-display text-3xl tracking-wide transition group-hover:text-cyan">{t}</h4>
                  <p className="text-sm text-white/55">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── STATS ───────────── */
function Stats() {
  const stats = [
    ["500+", "Tracks released"],
    ["120+", "Artists & bands"],
    ["10+", "Years of sound"],
    ["24/7", "Creative energy"],
  ];
  return (
    <section className="border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-14 lg:grid-cols-4">
        {stats.map(([n, l]) => (
          <Reveal key={l} className="text-center">
            <div className="text-gradient font-display text-7xl sm:text-8xl">{n}</div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── PRICING ───────────── */
const plans = [
  { name: "Jam", price: "$25", unit: "/ hour", feats: ["Rehearsal room", "Backline included", "Basic PA system", "2-hour minimum"], hot: false },
  { name: "Record", price: "$60", unit: "/ hour", feats: ["Engineer included", "Live + control room", "Full mic locker", "Free raw stems export"], hot: true },
  { name: "Release", price: "$350", unit: "/ track", feats: ["Recording + Mixing + Mastering", "Producer input", "Streaming-ready masters", "2 free revisions"], hot: false },
];

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-32">
      <SectionTitle kicker="// Rates" title={<>Pick your <span className="text-gradient">frequency</span></>} sub="Sample prices — update them to match your studio." />
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <div
              className={`relative h-full rounded-3xl p-8 ${
                p.hot
                  ? "bg-gradient-to-b from-neon/25 via-violet/15 to-transparent ring-2 ring-neon shadow-[0_0_60px_rgba(255,46,147,.3)] lg:-translate-y-4"
                  : "glow-border bg-white/[0.03]"
              }`}
            >
              {p.hot && (
                <span className="absolute -top-3 left-8 rounded-full bg-neon px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-5xl">{p.name}</h3>
              <div className="my-6 flex items-end gap-2">
                <span className="font-display text-8xl leading-none">{p.price}</span>
                <span className="pb-3 font-mono text-sm text-white/50">{p.unit}</span>
              </div>
              <ul className="space-y-3">
                {p.feats.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-white/75">
                    <span className="text-cyan">♪</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`mt-8 block rounded-full py-3.5 text-center font-mono text-sm font-bold uppercase tracking-widest transition hover:scale-[1.03] ${
                  p.hot ? "bg-neon" : "border border-white/25 hover:border-neon hover:text-neon"
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── BOOKING ───────────── */
function Booking() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nService: ${d.get("service")}\nDate: ${d.get("date")}\n\n${d.get("msg")}`;
    window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent("Session booking — " + d.get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const field =
    "w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3.5 text-white outline-none transition placeholder:text-white/30 focus:border-neon focus:shadow-[0_0_0_3px_rgba(255,46,147,.2)]";
  return (
    <section id="book" className="relative overflow-hidden py-32">
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[150px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2">
        <div>
          <SectionTitle kicker="// Book now" title={<>Let's make <span className="text-gradient">noise.</span></>} sub="Tell us about your project and we'll get back within 24 hours to lock in your session." />
          <Equalizer bars={32} className="h-24 max-w-md opacity-80" />
        </div>
        <Reveal>
          <form onSubmit={onSubmit} className="glow-border space-y-4 rounded-3xl bg-black/50 p-8 backdrop-blur-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Your name" className={field} />
              <input name="phone" placeholder="Phone / WhatsApp" className={field} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <select name="service" className={field} defaultValue="Recording">
                {["Recording", "Mixing", "Mastering", "Production", "Podcast", "Rehearsal"].map((s) => (
                  <option key={s} className="bg-ink">{s}</option>
                ))}
              </select>
              <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
            </div>
            <textarea name="msg" rows={4} placeholder="Tell us about your project…" className={field} />
            <button className="w-full rounded-full bg-gradient-to-r from-neon to-violet py-4 font-mono text-sm font-bold uppercase tracking-widest shadow-[0_0_40px_rgba(255,46,147,.4)] transition hover:scale-[1.02]">
              {sent ? "✓ Opening your email app…" : "● Request session"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── LOCATION ───────────── */
function Location() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-32">
      <Reveal>
        <div className="glow-border grid overflow-hidden rounded-[2rem] bg-white/[0.03] lg:grid-cols-2">
          {/* stylised map */}
          <a
            href={STUDIO.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative flex min-h-[360px] items-center justify-center overflow-hidden bg-[#0b0a14]"
            aria-label="Open studio location on Google Maps"
          >
            <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="#8b5cf6" strokeOpacity=".2" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#g)" />
              <path d="M-10 300 C100 250 150 120 260 150 S380 60 420 40" stroke="#22d3ee" strokeOpacity=".5" strokeWidth="6" fill="none" />
              <path d="M60 420 C80 300 200 260 210 200 S300 100 340 -10" stroke="#ff2e93" strokeOpacity=".4" strokeWidth="4" fill="none" />
              <path d="M-10 120 L420 260" stroke="#fff" strokeOpacity=".12" strokeWidth="3" />
            </svg>
            <div className="relative text-center">
              <div className="relative mx-auto mb-5 grid h-20 w-20 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-neon/40" />
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-neon text-3xl shadow-[0_0_40px_#ff2e93]">📍</span>
              </div>
              <span className="inline-block rounded-full border border-white/30 bg-black/50 px-6 py-3 font-mono text-xs uppercase tracking-widest backdrop-blur transition group-hover:border-neon group-hover:bg-neon">
                Open in Google Maps ↗
              </span>
            </div>
          </a>

          <div className="p-8 sm:p-12">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-cyan">// Find us</p>
            <h2 className="font-display text-6xl">Come <span className="text-gradient">visit</span> the studio</h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-white/40">Location</dt>
                <dd className="mt-1 text-lg">
                  {STUDIO.address}{" "}
                  <a href={STUDIO.mapUrl} target="_blank" rel="noreferrer" className="text-neon underline underline-offset-4">
                    Get directions
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-white/40">Contact</dt>
                <dd className="mt-1 text-lg">
                  <a href={`tel:${STUDIO.phone.replace(/[^+\d]/g, "")}`} className="hover:text-neon">{STUDIO.phone}</a>
                  <br />
                  <a href={`mailto:${STUDIO.email}`} className="hover:text-neon">{STUDIO.email}</a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-white/40">Hours</dt>
                <dd className="mt-2 space-y-1.5">
                  {STUDIO.hours.map(([d, h]) => (
                    <div key={d} className="flex justify-between border-b border-dashed border-white/10 pb-1.5 font-mono text-sm">
                      <span className="text-white/60">{d}</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────── FOOTER ───────────── */
function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs uppercase tracking-widest text-white/40 sm:flex-row">
        <span>© {new Date().getFullYear()} {STUDIO.name} · All rights reserved</span>
        <div className="flex gap-6">
          <a href={STUDIO.instagram} className="hover:text-neon">Instagram</a>
          <a href={STUDIO.mapUrl} target="_blank" rel="noreferrer" className="hover:text-neon">Google Maps</a>
          <a href="#top" className="hover:text-neon">Back to top ↑</a>
        </div>
      </div>
      <div className="select-none text-center font-display text-[22vw] leading-[0.75] text-white/[0.04]">{STUDIO.name}</div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Rooms />
        <Gear />
        <Stats />
        <Pricing />
        <Booking />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
