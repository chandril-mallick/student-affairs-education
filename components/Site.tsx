"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { achieverRows, courses, filters, faqs, gallery, googleReviews, neetTopper, type Course } from "@/lib/data";


const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Courses", "#courses"],
  ["Results", "#results"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["Contact", "#contact"],
] as const;

/* Real Student Affairs tree logo: horizontal on light surfaces,
   stacked light variant in the navy footer/onboarding. */
function Logo({ variant = "horizontal" }: { variant?: "horizontal" | "stacked" }) {
  return (
    <a href="#home" className="inline-flex shrink-0 items-center" aria-label="Student Affairs Education home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={variant === "stacked" ? "/student-logo-stacked-light.png?v=20261216-logo" : "/student-logo-horizontal.png?v=20261216-logo"}
        alt="Student Affairs Education"
        width={variant === "stacked" ? 894 : 1267}
        height={variant === "stacked" ? 834 : 360}
        loading="eager" className={`brand-logo w-auto object-contain ${variant === "stacked" ? "h-28 max-w-[240px]" : "h-14 max-w-[300px]"}`}
      />
    </a>
  );
}

function MobileFloatingLogo({ visible }: { visible: boolean }) {
  return (
    <a
      href="#home"
      aria-label="Student Affairs Education home"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`mobile-floating-logo fixed left-1/2 top-[max(0.5rem,env(safe-area-inset-top))] z-50 transition-opacity duration-300 lg:hidden ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* Original logo directly on the header background — no capsule */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img decoding="async" src="/student-logo-horizontal.png?v=20261216-logo" alt="Student Affairs Education" width={1267} height={360} className="brand-logo h-10 w-auto max-w-[76vw] object-contain sm:h-11" loading="eager" />
    </a>
  );
}

function GoogleG({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-label="Google" role="img">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/>
    </svg>
  );
}

function ContactIcon({ kind }: { kind: string }) {
  const paths: Record<string, React.ReactNode> = {
    Institute: <><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /></>,
    Address: <><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></>,
    "Phone / WhatsApp": <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
    "Landmark": <><circle cx="6" cy="18" r="2.4" /><circle cx="18" cy="6" r="2.4" /><path d="M8 16.5 16 7.5" /></>,
    "Online classes": <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M10 9.5v5l4.5-2.5zM9 21h6" /></>,
    Hours: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
  };
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-amberx" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[kind] ?? paths.Address}</svg>
    </span>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.8l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a11.6 11.6 0 0 0 4.5 4c1.7.8 2.3.9 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z"/>
    </svg>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function LineIcon({ d, className = "h-5 w-5" }: { d: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
  );
}

function CarouselControls({ targetRef, label }: { targetRef: RefObject<HTMLDivElement | HTMLOListElement | null>; label: string }) {
  const scroll = (dir: 1 | -1) => targetRef.current?.scrollBy({ left: dir * Math.min(targetRef.current.clientWidth * 0.85, 380), behavior: "smooth" });
  return (
    <div className="mt-3 flex items-center justify-center gap-3">
      <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${label} back`} className="grid h-11 w-11 place-items-center rounded-full bg-white font-extrabold text-navy ring-1 ring-border transition hover:ring-cyanx">←</button>
      <span className="text-xs font-bold uppercase tracking-widest text-muted">Swipe or use arrows</span>
      <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${label} forward`} className="grid h-11 w-11 place-items-center rounded-full bg-navy font-extrabold text-white transition hover:bg-cobalt">→</button>
    </div>
  );
}

const onboardingScreens = [
  {
    kicker: "Welcome to Student Affairs Education",
    title: "Boards to NEET & JEE.",
    text: "Classes 9–12 (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation — in Basunagar, Madhyamgram.",
    formula: "CONCEPTS → PRACTICE → MOCK TESTS",
    chips: ["Classes 9–12", "NEET · JEE · CLAT · CUET", "★ 5.0 · 119 Google reviews"],
  },
  {
    kicker: "Small Batches · Personal Attention",
    title: "Every concept, explained.",
    text: "Physics, Chemistry, Biology and Mathematics taught step by step, with regular assessments, study materials and doubt-clearing until concepts click.",
    formula: "ICSE · ISC · CBSE",
    chips: ["Board-pattern answers", "Mock tests", "Doubt-clearing"],
  },
  {
    kicker: "Admission Open · Madhyamgram",
    title: "Your success journey starts here.",
    text: "Choose Classes 9–12 boards or NEET, JEE, CLAT, CUET, NDA & NATA preparation, check the syllabus, and send a quick admission enquiry. Batch timing and final fee are confirmed by the centre.",
    formula: "PHYSICS · CHEMISTRY · BIOLOGY · MATHS",
    chips: ["Explore 10 courses", "Board + competitive prep", "WhatsApp enquiry"],
  },
];

function Onboarding({ onDone }: { onDone: (destination?: string) => void }) {
  const [step, setStep] = useState(0);
  const s = onboardingScreens[step];
  const last = step === onboardingScreens.length - 1;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDone();
      if (e.key === "ArrowRight" && !last) setStep((v) => Math.min(v + 1, onboardingScreens.length - 1));
      if (e.key === "ArrowLeft") setStep((v) => Math.max(v - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last, onDone]);
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-navy px-5 py-8 text-white" role="dialog" aria-modal="true" aria-label="Welcome to Student Affairs Education">
      {/* Decorative side labels hidden on mobile so the loading/onboarding
          logo sits clean with no grid-like elements beside it. */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block" aria-hidden="true">
        {["Classes 9–12", "ICSE · ISC · CBSE", "NEET · JEE · CLAT · CUET", "NDA · NATA"].map((f, i) => (
          <span key={f} className="floaty absolute font-mono text-lg font-bold text-tealx/40" style={{ left: `${8 + i * 24}%`, top: `${12 + (i % 2) * 68}%`, animationDelay: `${i * 0.7}s` }}>{f}</span>
        ))}
      </div>
      <button onClick={() => onDone()} className="absolute right-5 top-5 z-10 min-h-[44px] rounded-full px-4 text-sm font-bold text-cyansoft ring-1 ring-white/25 transition hover:bg-white/10">Skip ✕</button>
      <div className="relative mx-auto grid min-h-full w-full max-w-xl place-items-center">
        <div key={step} className="fade-up w-full text-center">
          <div className="mx-auto mb-6 w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img decoding="async" src="/student-logo-stacked-light.png?v=20261216-logo" alt="Student Affairs Education" width={894} height={834} className="brand-logo floating-logo mx-auto h-40 w-auto max-w-[86vw] object-contain sm:h-48" loading="eager" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amberx">{s.kicker}</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">{s.title}</h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-cyansoft">{s.text}</p>
          <p className="mt-6 font-mono text-2xl font-bold text-amberx">{s.formula}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Highlights">
            {s.chips.map((chip) => <li key={chip} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/15">{chip}</li>)}
          </ul>
          <div className="mt-8 flex items-center justify-center gap-2" aria-label={`Step ${step + 1} of 3`}>
            {onboardingScreens.map((screen, i) => (
              <button key={screen.kicker} onClick={() => setStep(i)} aria-label={`Go to onboarding step ${i + 1}`} aria-current={i === step ? "step" : undefined} className={`h-2.5 rounded-full transition-all ${i === step ? "w-9 bg-amberx" : "w-2.5 bg-white/30 hover:bg-white/60"}`} />
            ))}
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-cyansoft/80">Step {step + 1} of 3</p>
          {last ? (
            <div className="mx-auto mt-7 grid max-w-md gap-3 sm:grid-cols-2">
              <button onClick={() => onDone("#courses")} className="min-h-[52px] rounded-full bg-amberx px-6 font-display font-extrabold text-navy transition hover:brightness-110">Explore Courses →</button>
              <a href="/checkout" className="grid min-h-[52px] place-items-center rounded-full px-6 font-display font-extrabold text-white ring-2 ring-cyanx transition hover:bg-cyanx/15">Enroll Now →</a>
            </div>
          ) : (
            <div className="mt-7 flex items-center justify-center gap-3">
              {step > 0 && <button onClick={() => setStep(step - 1)} className="min-h-[50px] rounded-full px-6 font-display font-extrabold text-white ring-1 ring-white/30 transition hover:bg-white/10">← Back</button>}
              <button onClick={() => setStep(step + 1)} className="min-h-[50px] rounded-full bg-amberx px-8 font-display font-extrabold text-navy transition hover:brightness-110">Continue →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* NEET (UG) 2026 topper highlight — Priyodeep Saha, AIR 3057.
   Flat solid-colour card: portrait left, rank + stats right;
   stacks on mobile. Figures exactly as on the centre's poster. */
function TopperHighlight() {
  return (
    <article className="mx-auto mt-10 grid max-w-4xl overflow-hidden rounded-[1.75rem] bg-white text-left text-ink shadow-lg md:grid-cols-[300px_1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        decoding="async"
        src={neetTopper.photo}
        alt={`${neetTopper.name}, ${neetTopper.exam} topper of Student Affairs Education`}
        width={594}
        height={894}
        loading="eager"
        className="h-80 w-full object-cover object-top md:h-full md:min-h-[380px]"
      />
      <div className="p-6 sm:p-8">
        <span className="rounded-full bg-amberx px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy">
          ★ Our Proud Topper · {neetTopper.exam}
        </span>
        <h3 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">{neetTopper.name}</h3>
        <p className="mt-1 text-sm font-semibold text-muted">Your hard work, our pride — heartiest congratulations!</p>
        <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-cyanx">All India Rank</p>
        <p className="font-display text-6xl font-extrabold leading-none text-navy sm:text-7xl">
          {neetTopper.rank}
          <span className="ml-3 align-middle text-base font-extrabold uppercase tracking-wide text-amberx">{neetTopper.exam}</span>
        </p>
        <dl className="mt-6 grid grid-cols-3 divide-x divide-border border-t border-border pt-5 text-center">
          {[
            ["Marks", neetTopper.marks],
            ["Percentile", neetTopper.percentile],
            ["Category", neetTopper.category],
          ].map(([label, value]) => (
            <div key={label} className="px-2">
              <dt className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">{label}</dt>
              <dd className="mt-1 font-display text-base font-extrabold text-navy sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

/* Result 2025 achievers: one student per card — photo on top, marks,
   then name — in slow always-scrolling rows (Class 10 / Class 12 /
   Competitive). Row duplicated once for a seamless loop; the copy is
   aria-hidden. Pauses on hover/touch (CSS) so a name can be read. */
function AchieverMarquee() {
  const durations = ["62s", "56s", "44s"];
  return (
    <div className="mt-10 space-y-7 text-left">
      {achieverRows.map((row, rowIdx) => (
        <div key={row.title}>
          <h3 className="mb-3 flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-[0.18em] text-amberx">
            <span aria-hidden="true">★</span> {row.title}
            <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
          </h3>
          <div className="achiever-marquee -mx-4 px-4 sm:-mx-6 sm:px-6" aria-label={`${row.title} achievers`}>
            <div
              className={`achiever-track gap-3 sm:gap-4 ${rowIdx === 1 ? "reverse" : ""}`}
              style={{ "--achiever-duration": durations[rowIdx] } as React.CSSProperties}
            >
              {[...row.items, ...row.items].map((s, i) => (
                <article
                  key={`${s.name}-${s.marks}-${i}`}
                  aria-hidden={i >= row.items.length || undefined}
                  className="w-[148px] shrink-0 rounded-3xl bg-white px-3 pb-4 pt-5 text-center shadow-lg sm:w-[176px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    decoding="async"
                    src={s.photo}
                    alt={i < row.items.length ? `${s.name}, ${row.title}` : ""}
                    width={320}
                    height={320}
                    loading="eager"
                    className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-amberx/70 sm:h-28 sm:w-28"
                  />
                  <p className="mt-3 font-display text-lg font-extrabold leading-tight text-navy sm:text-xl">{s.marks}</p>
                  <p className="mt-1 text-[13px] font-bold leading-snug text-ink">{s.name}</p>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cyanx">{s.tag ?? `${row.title.replace("Result 2025 · ", "")} · 2025`}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      ))}
      <p className="text-center text-xs font-semibold text-cyansoft">Result 2025 achievers of Student Affairs Education — hover or touch a row to pause and read.</p>
    </div>
  );
}

export default function Site() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Courses");
  const [selected, setSelected] = useState<Course | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState<Course | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [logoVisible, setLogoVisible] = useState(true);
  const coursesRailRef = useRef<HTMLDivElement>(null);
  const methodologyRailRef = useRef<HTMLOListElement>(null);
  const whyRailRef = useRef<HTMLDivElement>(null);
  const diagramsRailRef = useRef<HTMLDivElement>(null);
  const reviewsRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setLogoVisible(window.scrollY < window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "courses", "enroll", "gallery", "contact"];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      if (!localStorage.getItem("student-affairs-onboarded")) setShowOnboarding(true);
    } catch {
      setShowOnboarding(true);
    }
  }, []);

  const finishOnboarding = (destination?: string) => {
    try {
      localStorage.setItem("student-affairs-onboarded", "1");
    } catch {}
    setShowOnboarding(false);
    if (destination) {
      window.setTimeout(() => document.querySelector(destination)?.scrollIntoView({ behavior: "smooth" }), 60);
    }
  };

  const visibleCourses = useMemo(
    () => (filter === "All Courses" ? courses : courses.filter((c) => c.tags.includes(filter === "Board Preparation" ? "Board" : filter))),
    [filter]
  );
  const visibleGallery = gallery.filter((g) => galleryFilter === "All" || g.category === galleryFilter);
  const visibleFaqs = faqs.filter(
    (f) => f.q.toLowerCase().includes(faqQuery.toLowerCase()) || f.a.toLowerCase().includes(faqQuery.toLowerCase())
  );

  const whatsappMessage = `Hello Sir, I am interested in joining Student Affairs Education${
    enrollCourse ? ` for ${enrollCourse.title}` : ""
  }. Please share course details and batch information.`;

  return (
    <div className="min-h-screen bg-mist">
      {showOnboarding && <Onboarding onDone={finishOnboarding} />}

      {/* Mobile: no top navbar items — centred floating brand logo only; bottom nav handles navigation */}
      <MobileFloatingLogo visible={logoVisible && !showOnboarding} />

      {/* Desktop NAV */}
      <header className="sticky top-0 z-50 hidden border-b border-border bg-white shadow-sm shadow-navy/5 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3">
          <Logo />
          <nav className="flex items-center gap-1" aria-label="Primary">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-navy transition hover:bg-mist hover:text-cobalt">
                {label}
              </a>
            ))}
          </nav>
          <a href="/checkout" className="inline-flex min-h-[44px] items-center rounded-full bg-amberx px-5 font-display text-sm font-extrabold text-navy transition hover:brightness-110">
            Enroll Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section data-section="1-hero-highlights" id="home" className="relative overflow-hidden border-b-4 border-amberx bg-white text-navy">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {["F = ma", "H₂O · CO₂", "Cell → Organism", "∫ dx · πr²", "NEET · JEE"].map((f, i) => (
            <span
              key={f}
              className="floaty absolute hidden font-mono font-bold text-cyanx/15 md:block"
              style={{ left: `${4 + i * 20}%`, top: `${10 + (i % 3) * 30}%`, animationDelay: `${i * 0.6}s` }}
            >
              {f}
            </span>
          ))}
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-12 pt-28 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-32 lg:grid-cols-2 lg:pb-24 lg:pt-16">
          <div className="fade-up relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-amberx/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-navy ring-1 ring-amberx/50">
              Classes 9–12 · NEET · JEE · CLAT · CUET
            </p>
            <h1 className="text-balance mt-5 font-display text-[clamp(2.35rem,11vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight">
              Learn Strong.
              <span className="relative block text-cobalt">Crack Boards & Beyond.<svg className="absolute -bottom-2 left-0 w-[min(14rem,72vw)] text-amberx" viewBox="0 0 220 12" fill="none" aria-hidden="true"><path d="M3 9C60 3 160 3 217 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/></svg></span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Classes 9–12 boards (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation — small batches, personal attention, regular assessments and mock tests in Basunagar, Madhyamgram.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap">
              <a href="#courses" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-amberx px-6 text-center font-display font-extrabold text-navy transition hover:brightness-110 sm:px-7">
                Explore Courses
              </a>
              <a href="/checkout" className="inline-flex min-h-[52px] items-center justify-center rounded-full px-6 text-center font-display font-extrabold text-navy ring-2 ring-navy transition hover:bg-navy hover:text-white sm:px-7">
                Enroll Now →
              </a>
            </div>
            <a href="#reviews" className="mt-7 flex w-fit max-w-full items-center gap-3 rounded-full bg-white py-2 pl-3 pr-4 text-navy shadow-md ring-1 ring-border">
              <GoogleG className="h-6 w-6 shrink-0" />
              <span className="text-sm font-extrabold">5.0 <span className="text-amberx">★★★★★</span></span>
              <span className="truncate text-xs font-semibold text-muted">119 Google reviews</span>
            </a>
            <p className="mt-4 text-sm font-semibold text-muted">Class 9 Foundation → Class 12 Boards → NEET · JEE · CLAT · CUET · NDA · NATA</p>
          </div>
          <div className="relative">
            <figure className="relative overflow-hidden rounded-[1.75rem] bg-mist ring-2 ring-amberx shadow-xl shadow-navy/15">
              <span className="absolute left-3 top-3 z-10 rounded-2xl bg-white/95 px-3 py-1.5 text-xs font-extrabold text-navy shadow-lg sm:left-4 sm:top-4 sm:px-4 sm:py-2 sm:text-sm">★ 5.0 <span className="font-semibold text-muted">· 119 reviews</span></span>
              <span className="absolute bottom-14 right-3 z-10 rounded-2xl bg-navy/90 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg ring-1 ring-cyanx/40 sm:right-4 sm:px-4 sm:py-2 sm:text-sm">Concepts · Practice · Mock Tests · Results</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img decoding="async" src="/images/real-classroom.jpg?v=20261216-real" alt="Students learning at Student Affairs Education, Madhyamgram" className="aspect-[16/10] w-full bg-mist object-cover object-center" loading="eager" fetchPriority="high" />
              <figcaption className="bg-white px-5 py-3 text-xs font-semibold text-muted">Students at work — concepts, practice and board preparation in Madhyamgram</figcaption>
            </figure>
          </div>
        </div>
        {/* Highlights merged into Hero (Section 1) */}
      <div className="relative overflow-hidden bg-amberx py-3" aria-hidden="true"><div className="ticker-track flex w-max gap-10 whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-widest text-navy">{Array(2).fill(["Classes 9–12","ICSE · ISC · CBSE","NEET Preparation","JEE Preparation","CLAT · CUET","NDA · NATA","Small Batches","Mock Tests"]).flat().map((t,i)=>(<span key={i}>✦ {t}</span>))}</div></div>
      <div aria-label="Highlights" className="relative border-b border-border bg-white">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-8 overflow-x-auto px-4 py-5 sm:px-6 lg:justify-between">
          {[["∑","Concept Clarity"],["✎","Board Answer Writing"],["◎","Mock Tests"],["?","Doubt-Clearing"],["↻","Regular Assessments"],["♡","Personal Attention"]].map(([icon,label])=>(
            <span key={label} className="flex shrink-0 items-center gap-2 text-sm font-bold text-ink"><span className="text-lg text-cyanx" aria-hidden="true">{icon}</span>{label}</span>
          ))}
        </div>
      </div>
      </section>

      {/* ABOUT (Section 2) */}
      <section data-section="2-about" id="about" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl shadow-xl shadow-navy/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img decoding="async" src="/images/real-signboard.jpg?v=20261216-real" alt="Students learning together at Student Affairs Education" className="aspect-[16/10] h-full w-full bg-mist object-cover object-center" loading="eager" />
            <figcaption className="bg-white px-5 py-3 text-xs font-semibold text-muted">
              Classroom moments at Student Affairs Education, Basunagar, Madhyamgram.
            </figcaption>
          </figure>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyanx">About Student Affairs Education</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Where concepts finally click.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Student Affairs Education is Basunagar, Madhyamgram's coaching centre for Classes 9–12 (ICSE, ISC & CBSE) and competitive exams — NEET, JEE, CLAT, CUET, NDA and NATA. Small batches, personalized attention, regular assessments, study materials and mock tests help every student progress with confidence.
            </p>
            <ul className="mt-6 space-y-3 font-semibold text-ink">
              {["Classes 9–10 — ICSE & CBSE board foundation", "Classes 11–12 — ISC & CBSE Physics, Chemistry, Biology & Maths", "NEET · JEE · CLAT · CUET · NDA · NATA preparation", "Small batches, study materials, mock tests & doubt-clearing"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyanx/15 text-sm text-cyanx">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </section>

      {/* TANMOY SIR (Section 3) */}
      <section data-section="3-teacher" id="teacher" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <figure className="aesthetic-side relative min-h-[300px] overflow-hidden sm:min-h-[380px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img decoding="async" src="/images/real-interior.jpg?v=20261216-real" alt="Teaching at the whiteboard at Student Affairs Education" className="absolute inset-0 h-full w-full bg-mist object-cover object-center" loading="eager" />
          </figure>
          <div className="px-1 sm:px-2">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyanx">Meet Your Mentors</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">Meet the Faculty</h3>
            <p className="mt-1 font-semibold text-tealx">Classes 9–12 Boards · NEET · JEE · CLAT · CUET · NDA · NATA</p>
            <p className="mt-5 leading-relaxed text-muted">
              Our teachers turn difficult chapters into clear, practised steps — with small batches, personal attention and doubt-clearing sessions. Supportive teaching is what students mention again and again in our 119 Google reviews.
            </p>
            <ul className="mt-5 grid gap-2 text-sm font-bold text-navy sm:grid-cols-2">
              {[["Mr. P. Palit","Mathematics · JEE · NDA · NATA"],["Mr. B. Das","Physics · NEET · JEE"],["Mr. C. Aich","Chemistry · NEET · JEE"],["Mr. S. Saha","Biology · NEET"],["Mr. T. Acharya","Law · CLAT · LLB · CUET"],["Mr. N. Ghosh","Academic Counsellor · College Admission"]].map(([n,sub])=>(<li key={n} className="border-l-4 border-amberx bg-mist px-3 py-2">{n}<span className="block text-xs font-semibold text-muted">{sub}</span></li>))}
            </ul>
            <dl className="mt-7 grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              {[
                ["Boards", "ICSE · ISC · CBSE — Classes 9–12", <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>],
                ["Competitive", "NEET · JEE · CLAT · CUET · NDA · NATA", <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>],
                ["Subjects", "Physics · Chemistry · Biology · Mathematics · English", <path d="M18 5H8l6 7-6 7h10" />],
                ["Approach", "Small batches · assessments · mock tests", <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>],
              ].map(([k, v, icon]) => (
                <div key={k as string} className="flex gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amberx/20 text-navy" aria-hidden="true">
                    <LineIcon d={icon as React.ReactNode} />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <dt className="text-xs font-bold uppercase tracking-wider text-cyanx">{k}</dt>
                    <dd className="mt-1 font-semibold leading-snug text-ink">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/checkout" className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-amberx px-6 font-display font-extrabold text-navy transition hover:brightness-110">
                Enroll Now <span aria-hidden="true">→</span>
              </a>
              <button onClick={() => setWhatsappOpen(true)} className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-tealx px-6 font-display font-extrabold text-white transition hover:brightness-110">
                <WhatsAppIcon /> WhatsApp Us
              </button>
              <a href="tel:+916290268157" className="inline-flex min-h-[50px] items-center gap-2 rounded-full px-6 font-display font-extrabold text-navy ring-2 ring-navy/20 transition hover:ring-navy">
                <PhoneIcon className="h-[18px] w-[18px]" /> Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section data-section="4-courses" id="courses" className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow mx-auto flex w-fit bg-cyanx/10 text-cyanx">Our Courses</p>
          <h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Pick your path to success.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            Start with a strong Class 9 foundation, master Classes 11–12 boards, and prepare for NEET, JEE, CLAT, CUET, NDA or NATA with the same supportive team. Tap a course to see its syllabus. Fees shown are indicative — final fee and batch timings are confirmed personally by the centre.
          </p>
          <div className="no-scrollbar snap-rail -mx-4 mt-9 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0" role="tablist" aria-label="Course filters">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-[44px] shrink-0 rounded-full px-5 text-sm font-bold transition ${
                  filter === f ? "bg-navy text-white" : "bg-mist text-ink ring-1 ring-border hover:ring-cyanx"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-xs font-bold uppercase tracking-widest text-muted lg:hidden">Swipe to explore courses →</p>
          <div ref={coursesRailRef} className="rail tilt-scene -mx-4 mt-4 px-4 sm:-mx-6 sm:px-6" aria-label="Courses carousel">
            {visibleCourses.map((c) => (
              <article key={c.id} className="fade-up clean-card flex w-[min(78vw,300px)] flex-col p-4 sm:w-[310px]">
                <div className="group relative -mx-4 -mt-4 mb-4 overflow-hidden">
                  <img decoding="async" src={c.id==="neet"?"/images/mascot-neet.jpg":c.id==="jee"||c.id==="nda"||c.id==="nata"?"/images/mascot-jee.jpg":c.id==="clat-cuet"?"/images/mascot-law.jpg":"/images/mascot-boards.jpg"} alt={`${c.title} mascot banner`} loading="eager" className="aspect-[16/7] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <img src="/student-logo-horizontal.png?v=20261216-logo" alt="" aria-hidden="true" className="absolute left-2 top-2 h-7 w-auto rounded bg-white/90 px-1 object-contain" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">{c.title.split("—")[0]}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full px-3 py-1 text-xs font-extrabold text-navy" style={{ background: c.accent, color: c.accent === "#C9A227" ? "#0B1F4A" : "#FFFFFF" }}>
                    {c.category}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">{c.klass}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-navy">{c.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{c.description}</p>
                <ul className="mt-3 space-y-1 text-sm font-semibold text-ink">
                  {c.outcomes.slice(0,1).map((o) => (
                    <li key={o}>✓ {o}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs font-bold text-tealx">{c.level}</p>
                <p className="mt-1 text-sm font-extrabold text-navy">₹{c.fee.toLocaleString("en-IN")}<span className="text-xs font-bold text-muted">/month indicative · final fee by centre</span></p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setSelected(c)} className="min-h-[42px] flex-1 rounded-full font-display text-sm font-extrabold text-navy ring-2 ring-navy transition hover:bg-navy hover:text-white">
                    View Details
                  </button>
                  <a
                    href={`/checkout?course=${c.id}`}
                    className="grid min-h-[42px] flex-1 place-items-center rounded-full bg-amberx font-display text-sm font-extrabold text-navy transition hover:brightness-110"
                  >
                    Enroll Now
                  </a>
                </div>
              </article>
            ))}
          </div>
          <CarouselControls targetRef={coursesRailRef} label="courses" />
          {visibleCourses.length === 0 && <p className="mt-10 text-center font-semibold text-muted">No course in this category yet — try All Courses.</p>}
        </div>
      </section>

      {/* METHODOLOGY (Section 5) */}
      <section className="bg-mist py-12"><div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="eyebrow mx-auto flex w-fit bg-amberx/20 text-navy">Preparation Resources</p><h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy">Learn. Practise. Revise. Repeat.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Study Material","Chapter notes & printed material for boards and entrances."],["Mock Tests","Regular mocks in exam pattern with analysis."],["PYQ Practice","Previous-year questions solved step by step."],["Doubt Sessions","Personal doubt-clearing in small batches."]].map(([t,d])=>(<article key={t} className="bg-white p-5"><h3 className="font-display font-extrabold text-navy">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></article>))}</div></div></section>
      <section data-section="5-methodology" id="methodology" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="eyebrow mx-auto flex w-fit bg-cyanx/10 text-cyanx">The Student Affairs Method</p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">How learning clicks here</h2>
        <ol ref={methodologyRailRef} className="rail -mx-4 mt-10 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:px-0" aria-label="Teaching methodology carousel">
          {[
            ["01", "Understand the Concept", "Why before how — every chapter starts with clear concepts, not memorisation."],
            ["02", "Practise Step by Step", "Classwork, homework and chapter tests build speed and accuracy."],
            ["03", "Clear Every Doubt", "Dedicated doubt-clearing and personal attention in small batches."],
            ["04", "Test, Revise, Succeed", "Mock tests, previous-year questions and revision cycles before boards and competitive exams."],
          ].map(([n, t, d]) => (
            <li key={n} className="aesthetic-side relative w-[min(74vw,280px)] border-l-4 border-amberx bg-white py-6 pl-6 pr-5 sm:w-[280px] lg:w-auto">
              <span className="font-mono text-4xl font-extrabold text-cyanx/35">{n}</span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-navy">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="lg:hidden"><CarouselControls targetRef={methodologyRailRef} label="teaching methodology" /></div>
      </section>

      {/* WHY CHOOSE (Section 6) */}
      <section data-section="6-why-choose" id="why" className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="eyebrow mx-auto flex w-fit bg-cyanx/10 text-cyanx">Why Student Affairs Education</p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy">Why students choose us</h2>
        <div ref={whyRailRef} className="rail tilt-scene -mx-4 mt-8 px-4 sm:-mx-6 sm:px-6" aria-label="Why choose Student Affairs Education carousel">
          {[
            ["∑", "Strong Concepts", "Physics, Chemistry, Biology and Maths taught concept-first, chapter by chapter."],
            ["◎", "Small Batches", "Personalized attention so no student is left behind."],
            ["✎", "Study Materials", "Comprehensive notes and materials for boards and competitive exams."],
            ["↻", "Regular Assessments", "Chapter tests and mock tests track progress continuously."],
            ["?", "Doubt-Clearing Sessions", "Dedicated sessions until every concept clicks — students praise this in reviews."],
            ["🎓", "Boards + Competitive", "ICSE, ISC & CBSE boards with NEET, JEE, CLAT, CUET, NDA & NATA preparation."],
            ["★", "5.0★ on Google", "119 Google reviews from students in Madhyamgram."],
            ["♡", "Supportive Teachers", "Friendly guidance and encouragement at every step."],
          ].map(([icon, t, d]) => (
            <div key={t} className="tilt-card clean-card w-[min(76vw,290px)] p-5 sm:w-[290px]">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyanx/15 text-xl font-extrabold text-cyanx" aria-hidden="true">{icon}</div>
              <h4 className="mt-4 font-display font-extrabold text-navy">{t}</h4>
              <p className="mt-1.5 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
        <CarouselControls targetRef={whyRailRef} label="why choose Student Affairs Education" />
        </div>
      </section>

      {/* COMMERCE SUBJECTS (Section 7) */}
      <section data-section="7-diagrams" id="diagrams" aria-label="Subjects visualised" className="overflow-hidden bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow mx-auto flex w-fit bg-amberx/20 text-navy">Concepts · Practice · Confidence</p>
          <h2 className="text-balance mt-3 text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">Core subjects. One clear system.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">Physics numericals, Chemistry concepts, Biology diagrams and Mathematics practice — each taught the way board and competitive examiners expect.</p>
        </div>
        <div ref={diagramsRailRef} className="no-scrollbar snap-rail mx-auto mt-10 flex max-w-7xl gap-4 overflow-x-auto px-4 pb-2 sm:px-6 lg:grid lg:grid-cols-4 lg:overflow-visible" aria-label="Subjects carousel">
          {[
            ["/images/diagram-physics.svg", "Physics", "Concepts, numericals & NEET/JEE problem practice"],
            ["/images/diagram-chemistry.svg", "Chemistry", "Physical, Organic & Inorganic — made simple"],
            ["/images/diagram-biology.svg", "Biology", "NCERT concepts & diagrams — NEET focus"],
            ["/images/diagram-maths.svg", "Mathematics", "Practice, speed & board-ready answers"],
          ].map(([src, title, text]) => (
            <figure key={src} className="card-lift w-[min(82vw,340px)] shrink-0 overflow-hidden rounded-[1.75rem] bg-navy shadow-lg sm:w-[46vw] lg:w-auto lg:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img decoding="async" src={src} alt={`${title} subject diagram`} loading="eager" className="aspect-[10/7] w-full object-cover" />
              <figcaption className="p-5"><span className="block font-display font-extrabold text-white">{title}</span><span className="mt-1 block text-sm text-cyansoft">{text}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="lg:hidden"><CarouselControls targetRef={diagramsRailRef} label="subjects" /></div>
      </section>

      {/* RESULTS (Section 8) */}
      <section data-section="8-results" id="results" className="bg-navy py-10 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-amberx">Student Achievements</p>
          <h2 className="mt-3 text-center font-display text-3xl font-extrabold sm:text-4xl">Result 2025 — our achievers</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-cyansoft">
Class 10, Class 12 and competitive-exam achievers of Student Affairs Education — confidence built chapter by chapter, through clarity, assessments and consistent practice.
          </p>
          <TopperHighlight />
          <AchieverMarquee />
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            <article className="card-lift overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img decoding="async" src="/images/real-certificates.jpg?v=20261216-real" alt="Students at Student Affairs Education" loading="eager" className="aspect-[4/5] w-full object-cover object-top" />
              <div className="p-5">
                <span className="rounded-full bg-amberx px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy">Classes 9–12 · Boards + Competitive</span>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-navy">Your Path to Success</h3>
                <ul className="mt-3 divide-y divide-border text-sm">
                  {[["9–10", "Board Foundation", "ICSE · CBSE", "Concepts + tests"], ["11–12", "Science & Boards", "ISC · CBSE", "PYQs + mock tests"], ["Entrance", "NEET · JEE · CLAT · CUET", "NDA · NATA", "Mock-test practice"]].map(([rank, name, school, marks]) => (
                    <li key={rank} className="flex items-center justify-between gap-3 py-2"><span><span className="block font-bold text-navy">{rank} · {name}</span><span className="block text-xs font-semibold text-muted">{school}</span></span><span className="shrink-0 font-display font-extrabold text-cyanx">{marks}</span></li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-muted">Your track at Student Affairs Education, Madhyamgram — boards to competitive exams.</p>
              </div>
            </article>
            {[
              ["/images/gallery-maths.jpg", "Mathematics · Classes 9–12", "Practice that fetches marks", "Step-by-step problem practice presented exactly as board examiners reward."],
              ["/images/gallery-board-revision.jpg", "Board Preparation", "Revise. Practise. Present.", "Previous-year questions, model tests and answer-writing practice before ICSE, ISC & CBSE boards."],
            ].map(([src, tag, title, text]) => (
              <article key={src} className="card-lift overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img decoding="async" src={src} alt={title} loading="eager" className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <span className="rounded-full bg-amberx px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy">{tag}</span>
                  <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded-[1.75rem] border border-white/15 bg-white/5 p-6">
              <div>
                <span className="rounded-full bg-tealx px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">Student trust</span>
                <h3 className="mt-4 font-display text-xl font-extrabold">5.0 ★ on Google</h3>
                <p className="mt-2 text-sm leading-relaxed text-cyansoft">119 Google reviews — students praise supportive teachers, doubt-clearing and personal attention.</p>
              </div>
              <a href="#reviews" className="mt-5 inline-flex min-h-[44px] items-center font-display text-sm font-extrabold text-amberx underline decoration-amberx decoration-2 underline-offset-4">Read Google reviews below</a>
            </article>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section data-section="9-gallery" id="gallery" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="eyebrow mx-auto flex w-fit bg-cyanx/10 text-cyanx">Photo Gallery</p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">Inside Student Affairs Education</h2>
        <div className="no-scrollbar snap-rail -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {["All", "Students", "Events", "Achievements"].map((c) => (
            <button
              key={c}
              onClick={() => { setGalleryFilter(c); setLightbox(null); }}
              aria-pressed={galleryFilter === c}
              className={`min-h-[42px] shrink-0 rounded-full px-5 text-sm font-bold transition ${galleryFilter === c ? "bg-navy text-white" : "bg-white ring-1 ring-border hover:ring-cyanx"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
          {visibleGallery.map((g, idx) => (
              <button key={g.src} onClick={() => setLightbox(idx)} aria-label={`Open photo: ${g.label}`} className="group relative block aspect-square w-full overflow-hidden rounded-2xl text-left sm:rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img decoding="async" src={g.src} alt={g.label} loading="eager" className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 ${g.src.includes("picnic") ? "object-top" : "object-center"}`} />
                <span className="absolute inset-x-0 bottom-0 bg-navy/85 px-2.5 py-2 text-[10px] font-bold leading-snug text-white sm:px-4 sm:py-3 sm:text-sm">
                  <span className="line-clamp-2">{g.label}</span>
                  <span className="mt-0.5 hidden font-semibold text-cyansoft sm:block">{g.category}</span>
                </span>
              </button>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Life at Student Affairs Education, Basunagar, Madhyamgram. Tap any photo to view.
        </p>
      </section>

      {/* REVIEWS */}
      <section data-section="10-reviews" id="reviews" className="overflow-hidden bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-cyanx"><GoogleG className="h-5 w-5" /> Google Reviews</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">What students praise</h2>
            </div>
            <div className="flex items-center gap-3">
              <GoogleG className="h-9 w-9" />
              <div><p className="font-display text-2xl font-extrabold leading-none text-navy">5.0 <span className="text-lg text-amberx">★★★★★</span></p><p className="mt-1 text-xs font-bold text-muted">119 Google reviews · verify on Maps</p></div>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-muted">Real reviews from our Google Business Profile (5.0 stars, 119 reviews) — supportive teachers, doubt-clearing, study materials and personal attention.</p>
        </div>
        <div ref={reviewsRailRef} className="rail tilt-scene mx-auto mt-8 max-w-7xl px-4 pb-2 sm:px-6" aria-label="Real Google reviews, swipe sideways">
          {googleReviews.map((review) => {
            const initials = review.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
            return (
              <article key={review.name} className="tilt-card clean-card flex w-[min(84vw,340px)] flex-col p-5 sm:w-[340px]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-extrabold text-white" aria-hidden="true">{initials}</span>
                    <span>
                      <span className="block font-display text-sm font-extrabold leading-tight text-navy">{review.name}</span>
                      <span className="mt-0.5 block text-xs font-semibold text-muted">{review.when} · Google</span>
                    </span>
                  </div>
                  <GoogleG className="h-6 w-6 shrink-0" />
                </div>
                <p className="mt-4 text-amberx" aria-label="Rated 5 out of 5 stars">★★★★★</p>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink">“{review.text}”</blockquote>
                <p className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-xs font-bold text-muted"><GoogleG className="h-4 w-4" /> Real Google review</p>
              </article>
            );
          })}
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CarouselControls targetRef={reviewsRailRef} label="Google reviews" />
          <a href="https://www.google.com/maps/search/?api=1&query=Student+Affairs+Education+Madhyamgram+700129" target="_blank" rel="noreferrer" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-6 font-display text-sm font-extrabold text-white"><GoogleG className="h-5 w-5" /> Read Reviews on Google</a>
        </div>
      </section>

      {/* FAQ (Section 11) */}
      <section data-section="11-faq" id="faq" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="eyebrow mx-auto flex w-fit bg-cyanx/10 text-cyanx">FAQ</p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">Questions, answered</h2>
        <label className="mt-9 block">
          <span className="sr-only">Search FAQs</span>
          <input
            value={faqQuery}
            onChange={(e) => setFaqQuery(e.target.value)}
            type="search" aria-label="Search frequently asked questions" placeholder="Search — NEET, boards, classes, fees…"
            className="min-h-[52px] w-full rounded-full bg-white px-6 font-semibold ring-1 ring-border outline-none focus:ring-2 focus:ring-cyanx"
          />
        </label>
        <div className="mt-6 space-y-3">
          {visibleFaqs.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl bg-white ring-1 ring-border">
              <button
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-display font-extrabold text-navy"
                aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                {f.q}
                <span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>}
            </div>
          ))}
          {visibleFaqs.length === 0 && <p className="text-center font-semibold text-muted">No matching question for “{faqQuery}”. Clear the search or enquire on WhatsApp.</p>}
        </div>
      </section>

      {/* ADMISSION + CONTACT (Section 12) */}
      <section data-section="12-admission-contact" id="enroll" className="scroll-mt-20">
        <div className="bg-mist py-12 text-ink lg:py-16">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cobalt">Admission Open · Enroll Now</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">Start your journey</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Tell us your class, board or competitive target — NEET, JEE, CLAT, CUET, NDA or NATA — in 5 quick steps. Final fee and batch are confirmed by the centre.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <a href={enrollCourse ? `/checkout?course=${enrollCourse.id}` : "/checkout"} className="inline-flex min-h-[44px] items-center font-display font-extrabold text-cobalt underline decoration-amberx decoration-2 underline-offset-4">
              Enroll Now · Preview Demo Checkout →
            </a>
            <span className="font-semibold text-muted">PhonePe · Google Pay · UPI · Card · No real charge</span>
          </p>
          <div className="mt-8 border-t border-border pt-8">
            <EnrollForm preselected={enrollCourse} />
          </div>
        </div>
        </div>

        <div id="contact" className="scroll-mt-24 bg-mist py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyanx">Contact & Location</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl">Visit us in Madhyamgram</h2>
            <dl className="mt-6">
              {[
                ["Institute", "STUDENT AFFAIRS EDUCATION — Classes 9–12 — ICSE, ISC & CBSE · NEET · JEE · CLAT · CUET · NDA · NATA"],
                ["Address", "Aditi Apartment, Swimming Pool Madhyamgram, near Basunagar, Basunagar, Madhyamgram, Kolkata, West Bengal 700129"],
                ["Phone / WhatsApp", "062902 68157"],
                ["Location", "Basunagar, Madhyamgram — near Swimming Pool"],
                ["Courses", "Classes 9–12 Boards · NEET · JEE · CLAT · CUET · NDA · NATA"],
                ["Hours", "Monday–Saturday · 7:30 AM–9:30 PM · Sunday closed"],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 border-b border-border py-4">
                  <ContactIcon kind={k} />
                  <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-cyanx">{k}</dt>
                  <dd className="mt-1 font-semibold text-ink">{k === "Phone / WhatsApp" ? (<><a className="underline decoration-amberx decoration-2 underline-offset-4" href="tel:+916290268157">{v}</a>{" · "}<a className="underline decoration-tealx decoration-2 underline-offset-4" href="https://wa.me/916290268157" target="_blank" rel="noreferrer">WhatsApp</a></>) : v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Student+Affairs+Education+Madhyamgram+700129" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-[48px] items-center rounded-full bg-cobalt px-6 font-display text-sm font-extrabold text-white transition hover:brightness-110">Get Directions on Google Maps →</a>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-white">
            <iframe title="Student Affairs Education location map — Madhyamgram 700129" src="https://www.google.com/maps?q=Student+Affairs+Education+Madhyamgram&z=17&output=embed" className="h-[360px] w-full border-0 sm:h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div><h3 className="font-display font-extrabold text-navy">Find your classroom</h3><p className="mt-0.5 text-sm text-muted">Aditi Apartment, near Basunagar, Madhyamgram, Kolkata 700129</p></div>
              <a href="https://www.google.com/maps/search/?api=1&query=Student+Affairs+Education+Madhyamgram+700129" target="_blank" rel="noreferrer" className="inline-flex min-h-[46px] items-center rounded-full bg-navy px-5 font-display text-sm font-extrabold text-white">Directions →</a>
            </div>
          </div>
        </div>
        </div>
        </div>
      </section>

      {/* FOOTER (separate global element) */}
      {/* Footer navy runs flush to the fixed bottom nav: bottom padding is
          only the nav clearance (72px bar + raised Enquire + safe-area),
          no extra blank space below the footer content. */}
      <footer className="mb-0 bg-navy pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-14 text-white lg:pb-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <Logo variant="stacked" />
            <p className="mt-4 text-sm leading-relaxed text-cyansoft">
              Classes 9–12 (ICSE, ISC & CBSE) plus NEET, JEE, CLAT, CUET, NDA & NATA preparation in Basunagar, Madhyamgram — small batches and personal attention.
            </p>
          </div>
          <nav aria-label="Quick links">
            <h3 className="font-display font-extrabold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cyansoft">
              {NAV.map(([label, href]) => (
                <li key={href}><a href={href} className="hover:text-white">{label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-display font-extrabold">Courses</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cyansoft">
              {courses.map((c) => (
                <li key={c.id}><a href={`/checkout?course=${c.id}`} className="hover:text-white">{c.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-extrabold">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cyansoft">
              <li>Aditi Apartment, near Basunagar, Madhyamgram 700129</li>
              <li><a href="tel:+916290268157" className="hover:text-white">062902 68157</a></li>
              <li>Basunagar, Madhyamgram</li>
              <li>ICSE · ISC · CBSE · Classes 9–12 · NEET · JEE</li>
              <li>★ 5.0 · 119 Google reviews</li>
            </ul>
            <button onClick={() => setWhatsappOpen(true)} className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-tealx px-6 font-display text-sm font-extrabold text-white">
              <WhatsAppIcon /> WhatsApp Enquiry
            </button>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 text-xs font-semibold text-cyansoft/80 sm:px-6">
          <p>© {new Date().getFullYear()} Student Affairs Education. Classes 9–12 · NEET · JEE — Madhyamgram.</p>
          <p className="flex gap-4"><a href="/privacy" className="underline-offset-4 hover:text-white hover:underline">Privacy Policy</a><a href="/terms" className="underline-offset-4 hover:text-white hover:underline">Terms</a></p>
        </div>
      </footer>

      {/* Mobile / tablet bottom navigation — app-style, Pinterest/coaching inspired */}
      <nav aria-label="Bottom" className="bottom-nav fixed inset-x-0 bottom-0 z-40 rounded-t-[1.75rem] border-t border-white/10 bg-navy shadow-[0_-12px_36px_rgba(15,23,42,.35)] lg:hidden">
        <div className="mx-auto grid w-full max-w-xl grid-cols-5 items-end gap-1 px-1.5 pb-2 pt-2 min-[380px]:px-2">
          {[
            ["home", "#home", "⌂", "Home"],
            ["courses", "#courses", "∑", "Courses"],
          ].map(([id, href, icon, label]) => (
            <a key={id} href={href} aria-current={activeSection === id ? "page" : undefined} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-extrabold transition ${activeSection === id ? "bg-white/10 text-amberx" : "text-cyansoft"}`}>
              <span className="text-xl leading-none" aria-hidden="true">{icon}</span>{label}
            </a>
          ))}
          <a href="/checkout" className="relative -mt-7 flex min-h-[68px] flex-col items-center justify-center gap-0.5 rounded-full bg-amberx text-[11px] font-extrabold text-navy shadow-xl shadow-amberx/30 ring-4 ring-mist">
            <span className="text-2xl leading-none" aria-hidden="true">✎</span>Enroll
          </a>
          <a href="#gallery" aria-current={activeSection === "gallery" ? "page" : undefined} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-extrabold transition ${activeSection === "gallery" ? "bg-white/10 text-amberx" : "text-cyansoft"}`}>
            <span className="text-xl leading-none" aria-hidden="true">▦</span>Gallery
          </a>
          <button onClick={() => setWhatsappOpen(true)} aria-label="Open WhatsApp enquiry" className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-extrabold text-[#0D9488]">
            <WhatsAppIcon className="h-6 w-6" />WhatsApp
          </button>
        </div>
      </nav>
      <a href="/checkout" className="fixed bottom-7 right-24 z-40 hidden min-h-[52px] items-center rounded-full bg-amberx px-6 font-display text-sm font-extrabold text-navy shadow-xl shadow-navy/25 transition hover:brightness-110 lg:inline-flex">
        Enroll Now
      </a>
      <button
        onClick={() => setWhatsappOpen(true)}
        aria-label="Open WhatsApp enquiry"
        className="fixed bottom-6 right-5 z-40 hidden h-16 w-16 place-items-center rounded-full bg-[#0D9488] text-3xl shadow-xl shadow-navy/30 transition hover:scale-105 lg:grid"
      >
        <span aria-hidden="true">✆</span>
      </button>
      <a
        href="#home"
        aria-label="Back to top"
        className="fixed bottom-6 left-5 z-40 hidden h-12 w-12 place-items-center rounded-full bg-navy font-extrabold text-white shadow-lg lg:grid"
      >
        ↑
      </a>

      {/* COURSE DETAIL MODAL */}
      {selected && (
        <Modal onClose={() => setSelected(null)} label={selected.title}>
          <span className="rounded-full px-3 py-1 text-xs font-extrabold text-navy" style={{ background: selected.accent, color: selected.accent === "#C9A227" ? "#0B1F4A" : "#FFFFFF" }}>
            {selected.category} · {selected.klass}
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold text-navy">{selected.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{selected.description}</p>
          <h4 className="mt-6 font-display font-extrabold text-navy">Chapter-wise syllabus</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {selected.syllabus.map((s, i) => (
              <li key={s} className="rounded-xl bg-mist px-4 py-3 text-sm font-semibold ring-1 ring-border">
                {i + 1}. {s}
              </li>
            ))}
          </ul>
          <h4 className="mt-6 font-display font-extrabold text-navy">What you will be able to do</h4>
          <ul className="mt-2 space-y-1.5 font-semibold text-ink">
            {selected.outcomes.map((o) => (
              <li key={o}>✓ {o}</li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            {[`Indicative fee — ₹${selected.fee.toLocaleString("en-IN")}/month + ₹500 admission (final fee confirmed by centre)`, "Batch timing — confirmed by centre", "Demo checkout preview — PhonePe · Google Pay · UPI · Card, no real charge"].map((t) => (
              <p key={t} className="rounded-xl bg-amberx/15 px-4 py-3 font-bold text-ink ring-1 ring-amberx/40">{t}</p>
            ))}
          </div>
          <a
            href={`/checkout?course=${selected.id}`}
            className="mt-7 grid min-h-[54px] w-full place-items-center rounded-full bg-amberx px-6 text-center font-display font-extrabold text-navy transition hover:brightness-110"
          >
            Enroll Now — {selected.title} →
          </a>
        </Modal>
      )}

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-navy/95 p-4" role="dialog" aria-modal="true" aria-label={visibleGallery[lightbox]?.label ?? "Gallery photo"}>
          <button onClick={() => setLightbox(null)} aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-xl text-white">✕</button>
          <figure className="max-h-[85vh] max-w-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img decoding="async" src={visibleGallery[lightbox]?.src} alt={visibleGallery[lightbox]?.label} className="mx-auto max-h-[68vh] w-auto rounded-3xl object-contain" />
            <figcaption className="mt-4 px-2 text-center font-bold leading-snug text-white">{visibleGallery[lightbox]?.label}<span className="mt-1 block text-xs font-semibold text-cyansoft">{visibleGallery[lightbox]?.category} · {(lightbox ?? 0) + 1} of {visibleGallery.length}</span></figcaption>
          </figure>
          <div className="absolute bottom-[calc(6.5rem+env(safe-area-inset-bottom))] flex gap-3 lg:bottom-6">
            <button onClick={() => setLightbox((lightbox - 1 + visibleGallery.length) % visibleGallery.length)} className="min-h-[46px] rounded-full bg-white px-6 font-display font-extrabold text-navy">← Prev</button>
            <button onClick={() => setLightbox((lightbox + 1) % visibleGallery.length)} className="min-h-[46px] rounded-full bg-amberx px-6 font-display font-extrabold text-navy">Next →</button>
          </div>
        </div>
      )}

      {/* WHATSAPP PANEL */}
      {whatsappOpen && (
        <Modal onClose={() => setWhatsappOpen(false)} label="WhatsApp enquiry">
          <h3 className="font-display text-2xl font-extrabold text-navy">WhatsApp Enquiry</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Ask us directly about Classes 9–12 boards or NEET, JEE, CLAT, CUET, NDA & NATA batches on WhatsApp at 062902 68157. Your message is ready below.
          </p>
          <p className="mt-4 rounded-2xl bg-mist p-5 font-semibold leading-relaxed text-ink ring-1 ring-border">{whatsappMessage}</p>
          <div className="mt-5 grid gap-3 sm:flex">
            <a
              href={`https://wa.me/916290268157?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank" rel="noreferrer"
              className="grid min-h-[50px] flex-1 place-items-center rounded-full bg-[#0D9488] font-display font-extrabold text-navy"
            >
              <span className="inline-flex items-center gap-2"><WhatsAppIcon /> Open WhatsApp</span>
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(whatsappMessage);
                  setCopied(true);
                } catch {}
              }}
              className="min-h-[50px] flex-1 rounded-full font-display font-extrabold text-navy ring-2 ring-[#0D9488]"
            >
              {copied ? "Copied ✓" : "Copy Message"}
            </button>
            <a href="#enroll" onClick={() => setWhatsappOpen(false)} className="grid min-h-[50px] flex-1 place-items-center rounded-full font-display font-extrabold text-navy ring-2 ring-navy">
              Enquiry Form
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end overflow-y-auto bg-navy/80 backdrop-blur-sm sm:items-start sm:p-4" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className="fade-up relative mx-auto max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:my-8 sm:max-h-none sm:rounded-3xl sm:p-9" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-mist font-extrabold text-navy ring-1 ring-border">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

function EnrollForm({ preselected }: { preselected: Course | null }) {
  const [step, setStep] = useState(0);
  const [courseId, setCourseId] = useState(preselected?.id ?? "");
  const [form, setForm] = useState({
    student: "",
    guardian: "",
    phone: "",
    email: "",
    klass: "Class 10",
    school: "",
    target: "Board Examination",
    centre: "Madhyamgram centre",
    batch: "Evening (to confirm)",
    contact: "WhatsApp",
    payment: "UPI",
    question: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  useEffect(() => {
    if (preselected) setCourseId(preselected.id);
  }, [preselected]);

  const course = courses.find((c) => c.id === courseId) ?? courses[0];
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (error) setError("");
  };

  const next = () => {
    if (step === 0 && !courseId) return setError("Please select a course to continue.");
    if (step === 1 && !form.student.trim()) return setError("Please enter the student's full name.");
    if (step === 2) {
      if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, "").replace(/^\+91/, "")))
        return setError("Please enter a valid 10-digit Indian mobile number for batch and fee details.");
      if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) return setError("That email looks incomplete. Please check it, or leave it blank.");
    }
    if (step === 4 && !agreed)
      return setError("Please tick the confirmation so it is clear no payment is being taken online today.");
    setError("");
    if (step === 4) {
      setReference(`CI-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
    }
    setStep(Math.min(step + 1, 5));
  };

  const reset = () => {
    setStep(0);
    setCourseId("");
    setReference("");
    setAgreed(false);
    setError("");
  };

  const inputCls =
    "min-h-[48px] w-full rounded-md border border-border bg-white px-3.5 font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-muted/70 focus:border-cobalt focus:ring-2 focus:ring-cobalt/15";
  const labelCls = "mb-1.5 block text-sm font-bold text-navy";
  const helpCls = "mt-1.5 text-xs font-medium leading-relaxed text-muted";
  const stepLabels = ["Course", "Student", "Guardian", "Preferences", "Review"];
  const whatsappText = `Hello Sir, I completed the Student Affairs Education admission enquiry for ${form.student || "my child"} (${course.title}, ${form.klass}, target ${form.target}, centre ${form.centre}). Reference: ${reference || "to be generated"}. Please share batch timing and fee details.`;

  if (step === 5) {
    return (
      <div className="fade-up text-ink">
        <div className="grid h-14 w-14 place-items-center rounded-full border-2 border-tealx text-2xl font-extrabold text-tealx" aria-hidden="true">✓</div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-tealx">Admission enquiry confirmed · No payment taken today</p>
        <h3 className="mt-2 font-display text-3xl font-extrabold text-navy">Welcome to Student Affairs Education, {form.student.split(" ")[0] || "student"}!</h3>
        <p className="mt-3 max-w-lg leading-relaxed text-muted">
          Admission enquiry for <strong className="text-ink">{form.student}</strong> — {course.title} at {form.centre}.
          Amount due today: <strong className="text-ink">₹0</strong>.
        </p>
        <p className="mt-4 font-mono text-sm font-bold text-navy">Reference: {reference}</p>
        <ol className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
          {[
            ["1 · We confirm", "We confirm your batch timing and the final fee on your preferred contact method."],
            ["2 · Visit the centre", "Come to Aditi Apartment, near Basunagar, Madhyamgram — or join online if confirmed for your batch."],
            ["3 · Start learning", "Bring your books and notebook; get your chapter plan and doubt support from class one."],
          ].map(([title, text]) => (
            <li key={title}>
              <span className="font-display text-sm font-extrabold text-navy">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          Send this enquiry on WhatsApp below and the centre will confirm your batch timing and fee.
        </p>
        <div className="mt-6 grid gap-3 sm:flex">
          <a
            href={`https://wa.me/916290268157?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noreferrer"
            className="grid min-h-[52px] place-items-center rounded-full bg-[#0D9488] px-7 font-display font-extrabold text-white"
          >
            <span className="inline-flex items-center gap-2"><WhatsAppIcon /> Send enquiry on WhatsApp</span>
          </a>
          <button onClick={reset} className="min-h-[52px] rounded-full px-7 font-display font-extrabold text-navy ring-1 ring-navy">
            Enquire for another course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-ink">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-cobalt">Admission Enquiry</p>
        <p className="text-sm font-bold text-muted">Step {step + 1} of 5</p>
      </div>
      <ol className="mt-3 grid grid-cols-5 gap-2" aria-label={`Step ${step + 1} of 5: ${stepLabels[step]}`}>
        {stepLabels.map((label, i) => (
          <li key={label} className="min-w-0">
            <button
              type="button"
              disabled={i >= step}
              onClick={() => i < step && setStep(i)}
              aria-current={i === step ? "step" : undefined}
              aria-label={i < step ? `Go back to ${label}` : label}
              className="flex min-h-[44px] w-full flex-col gap-2 text-left disabled:cursor-default"
            >
              <span className={`block h-[3px] w-full rounded-full ${i === step ? "bg-amberx" : i < step ? "bg-navy" : "bg-border"}`} />
              <span className={`block text-[9px] font-bold uppercase leading-tight min-[360px]:text-[10px] sm:text-[11px] ${i === step ? "text-navy" : "text-muted"}`}>{label}</span>
            </button>
          </li>
        ))}
      </ol>

      {step > 0 && (
        <div className="mt-2 flex items-center justify-between gap-4 border-y border-border py-3">
          <p className="min-w-0 text-sm text-muted">
            Selected course
            <span className="block truncate font-display font-extrabold text-navy">{course.title}</span>
            <span className="block text-xs font-semibold">₹{course.fee.toLocaleString("en-IN")}/month indicative</span>
          </p>
          <button type="button" onClick={() => setStep(0)} className="min-h-[44px] shrink-0 px-2 text-sm font-extrabold text-cobalt underline decoration-amberx decoration-2 underline-offset-4">Change</button>
        </div>
      )}

      {step === 0 && (
        <fieldset className="mt-6 min-w-0">
          <legend className="float-left w-full font-display text-2xl font-extrabold text-navy">Choose your course</legend>
          <p className="clear-both pt-2 text-sm leading-relaxed text-muted">Classes 9–12 boards or NEET, JEE, CLAT, CUET, NDA & NATA preparation — select one to continue. Batch timing and final fees will be confirmed by the centre.</p>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {courses.map((c) => {
              const selectedCourse = courseId === c.id;
              return (
                <label
                  key={c.id}
                  className={`flex min-h-[72px] cursor-pointer items-center gap-4 px-3 py-4 transition focus-within:ring-2 focus-within:ring-inset focus-within:ring-cobalt/40 sm:px-4 ${selectedCourse ? "bg-amberx/10 shadow-[inset_3px_0_0_#C9A227]" : "hover:bg-white/70"}`}
                >
                  <input type="radio" name="course" value={c.id} checked={selectedCourse} onChange={() => { setCourseId(c.id); if (error) setError(""); }} className="sr-only" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-cobalt">{c.category} · {c.klass}</span>
                    <span className="mt-1 block break-words font-display text-base font-extrabold leading-snug text-navy sm:text-lg">{c.title}</span>
                    <span className="mt-1 block text-sm font-medium text-muted">₹{c.fee.toLocaleString("en-IN")}/month indicative · Final fee confirmed by centre</span>
                  </span>
                  <span aria-hidden="true" className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-extrabold ${selectedCourse ? "bg-amberx text-navy" : "border border-slate-300 text-transparent"}`}>✓</span>
                  {selectedCourse && <span className="sr-only">Selected</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-extrabold text-navy">Student details</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">Only the student name is required here. Class and school help us match your board syllabus and batch pace.</p>
          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div><label className={labelCls} htmlFor="student">Student full name *</label><input id="student" className={inputCls} value={form.student} onChange={set("student")} autoComplete="name" placeholder="e.g. Aarav Sharma" /></div>
            <div>
              <label className={labelCls} htmlFor="klass">Current class</label>
              <select id="klass" className={inputCls} value={form.klass} onChange={set("klass")}>
                {["Class 9", "Class 10", "Class 11", "Class 12", "Dropper"].map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div><label className={labelCls} htmlFor="school">School name (optional)</label><input id="school" className={inputCls} value={form.school} onChange={set("school")} placeholder="Helps us match your ICSE / ISC / CBSE pace" /></div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-extrabold text-navy">Parent / guardian contact details</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">A mobile number is required so batch and fee details can be shared.</p>
          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div><label className={labelCls} htmlFor="guardian">Parent / guardian name</label><input id="guardian" className={inputCls} value={form.guardian} onChange={set("guardian")} autoComplete="name" placeholder="Optional" /></div>
            <div><label className={labelCls} htmlFor="phone">Mobile number *</label><input id="phone" className={inputCls} value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" aria-describedby="phone-help" /><p id="phone-help" className={helpCls}>Used for batch timing, fee and admission updates.</p></div>
            <div><label className={labelCls} htmlFor="email">Email</label><input id="email" className={inputCls} value={form.email} onChange={set("email")} type="email" autoComplete="email" placeholder="Optional" /></div>
            <div><label className={labelCls} htmlFor="contactMethod">Preferred contact method</label><select id="contactMethod" className={inputCls} value={form.contact} onChange={set("contact")}>{["WhatsApp", "Phone call", "Email"].map((k) => <option key={k}>{k}</option>)}</select><p className={helpCls}>Fastest: WhatsApp on 062902 68157.</p></div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-extrabold text-navy">Preferences or a question</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">Board examination or competitive goal — tell us your target; exact batch timing is confirmed after enquiry.</p>
          <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="target">Target examination</label>
              <select id="target" className={inputCls} value={form.target} onChange={set("target")}>
                {["Board Examination", "ICSE Board", "ISC Board", "CBSE Board", "NEET", "JEE", "CLAT / CUET", "NDA / NATA"].map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="centre">Preferred mode</label>
              <select id="centre" className={inputCls} value={form.centre} onChange={set("centre")}>
                {["Madhyamgram centre", "Online classes (to confirm)"].map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="batch">Preferred batch</label>
              <select id="batch" className={inputCls} value={form.batch} onChange={set("batch")}>
                {["Morning (to confirm)", "Evening (to confirm)", "Weekend (to confirm)", "Any"].map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2"><label className={labelCls} htmlFor="question">Your question (optional)</label><textarea id="question" className={`${inputCls} min-h-[96px] py-3`} value={form.question} onChange={(e)=>{setForm({...form,question:e.target.value}); if(error)setError("");}} placeholder="Ask about batches, subjects, NEET/JEE preparation…" /></div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-extrabold text-navy">Review and confirm</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">Review your enquiry before confirming. No payment is charged online today.</p>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {[
              ["Course", course.title],
              ["Student", form.student || "—"],
              ["Guardian", form.guardian || "—"],
              ["Mobile", form.phone || "—"],
              ["Email", form.email || "—"],
              ["Class", form.klass],
              ["Target", form.target],
              ["Mode", form.centre],
              ["Batch preference", form.batch],
              ["Contact via", form.contact],
              ["Question", form.question || "—"],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-border py-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-0.5 break-words font-bold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 border-t-2 border-navy pt-5">
            <h4 className="font-display font-extrabold text-navy">Order summary</h4>
            <dl className="mt-4 space-y-3 text-sm font-semibold">
              <div className="flex justify-between gap-4"><dt className="min-w-0 text-muted">{course.title} (indicative fee)</dt><dd className="shrink-0 text-right text-ink">₹{course.fee.toLocaleString("en-IN")}/month</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Admission enquiry</dt><dd className="text-tealx">Free</dd></div>
              <div className="flex justify-between gap-4 border-t border-border pt-3 font-display text-base font-extrabold text-navy"><dt>Due today</dt><dd>₹0</dd></div>
            </dl>
            <fieldset className="mt-7 min-w-0">
              <legend className="float-left w-full text-sm font-bold text-navy">How would you like to pay later?</legend>
              <div className="clear-both divide-y divide-border border-y border-border">
                {["UPI", "Card", "Cash at centre"].map((method) => (
                  <label key={method} className={`flex min-h-[52px] cursor-pointer items-center gap-3 px-3 text-sm font-bold transition focus-within:ring-2 focus-within:ring-inset focus-within:ring-cobalt/40 ${form.payment === method ? "bg-amberx/10 text-navy shadow-[inset_3px_0_0_#C9A227]" : "text-muted hover:bg-white/70"}`}>
                    <input type="radio" name="payment" value={method} checked={form.payment === method} onChange={set("payment")} className="h-4 w-4 shrink-0 accent-[#14337F]" />
                    {method}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-2 flex cursor-pointer items-start gap-3 border-b border-border py-4 text-sm font-semibold leading-relaxed text-ink">
              <input type="checkbox" checked={agreed} onChange={(e) => { setAgreed(e.target.checked); if (error) setError(""); }} className="mt-1 h-4 w-4 shrink-0 accent-[#14337F]" />
              I understand no payment is taken online now, and the fee will be confirmed by the centre.
            </label>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-6 border-l-[3px] border-red-600 bg-red-50/70 px-4 py-3 font-semibold text-red-700">
          {error}
        </p>
      )}

      <div className="sticky bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-20 mt-8 border-t border-border bg-mist/95 py-3 backdrop-blur lg:bottom-4">
        <p className="truncate text-xs font-semibold text-muted" aria-live="polite">
          {courseId ? <>Selected: <span className="font-bold text-navy">{course.title}</span></> : "Select a course to continue"}
        </p>
        <div className="mt-2 flex items-center gap-3">
          {step > 0 && (
            <button onClick={() => { setError(""); setStep(step - 1); }} className="min-h-[52px] shrink-0 px-2 font-display font-extrabold text-navy underline decoration-amberx decoration-2 underline-offset-4">
              ← Back
            </button>
          )}
          <button
            onClick={next}
            disabled={step === 0 && !courseId}
            className="min-h-[52px] flex-1 rounded-full bg-amberx px-5 font-display font-extrabold text-navy transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
          >
            {step === 4 ? "Confirm admission enquiry · Pay ₹0" : "Continue →"}
          </button>
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-muted">Enquiry only — no payment online today · Indicative fee &amp; batch confirmed by centre</p>
    </div>
  );
}
