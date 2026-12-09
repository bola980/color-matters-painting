"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  Building2,
  CircleCheck,
  Hammer,
  Home as HomeIcon,
  MapPin,
  MessageSquareText,
  Paintbrush,
  Phone,
  ShieldCheck,
  Star,
  Trees,
  UtensilsCrossed,
} from "lucide-react";
import EstimateWizard from "@/components/EstimateWizard";
import Logo from "@/components/Logo";

/* ------------------------------------------------------------------ */
/* Verified business data: Color Matters Painting, Inc., Marlborough, MA */
/* ------------------------------------------------------------------ */
const PHONE_TEL = "tel:+15082156701";
const PHONE_SMS = "sms:+15082156701";
const PHONE_DISPLAY = "(508) 215-6701";

/* Self-hosted images (verified HTTP 200 + visually confirmed). They live
   in public/images/ so they load from the same origin: no external CDN
   dependency, no broken-image risk. Relative paths (no leading slash) so
   they resolve on BOTH the Vercel root deployment and the GitHub Pages
   /color-matters-painting/ subpath. */
const HERO_IMG = "images/hero.jpg";
const HOUSE_IMG = "images/house.webp";
const INTERIOR_IMG = "images/interior.webp";
const CABINETS_IMG = "images/cabinets.webp";
const PAINTER_IMG = "images/painter.jpg";

const SERVICES = [
  {
    icon: HomeIcon,
    title: "Exterior Painting & Staining",
    copy: "Siding, trim, and porches. Thorough scraping and prep before any paint goes on.",
  },
  {
    icon: Paintbrush,
    title: "Interior Painting",
    copy: "Living spaces, ceilings, and doors. Crisp trim lines and full furniture protection.",
  },
  {
    icon: UtensilsCrossed,
    title: "Kitchen Cabinet Refinishing",
    copy: "Cabinet doors and drawers refinished to a factory-smooth finish.",
  },
  {
    icon: Trees,
    title: "Deck Cleaning & Staining",
    copy: "Weatherproof protection for New England wood, cleaned and stained right.",
  },
  {
    icon: Hammer,
    title: "Carpentry & Water-Damage Repairs",
    copy: "Siding, clapboard, and finish carpentry repaired before painting starts.",
  },
  {
    icon: Building2,
    title: "Commercial Painting & Pressure Washing",
    copy: "Offices, storefronts, and exterior washing for local businesses.",
  },
];

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Fast On-Site Estimate",
    copy: "Wilian walks the job with you, measures, and gives a clear written price.",
  },
  {
    n: "02",
    title: "Thorough Prep & Carpentry Repair",
    copy: "Scraping, sanding, caulking, and carpentry repairs happen before any paint goes on.",
  },
  {
    n: "03",
    title: "Premium Paints & Clean Jobsite",
    copy: "Top-grade paints, careful masking, and a tidy jobsite at the end of every day.",
  },
  {
    n: "04",
    title: "Final Walkthrough & 3-Year Warranty",
    copy: "You walk the finished job with the crew. The work is covered for 3 years.",
  },
];

const TOWNS = [
  "Marlborough",
  "Framingham",
  "Wellesley",
  "Weston",
  "Newton",
  "Natick",
  "Sudbury",
  "Arlington",
  "Milton",
  "Holliston",
];

const REVIEWS = [
  {
    quote:
      "Color Matters Painting was recommended to us and their work exceeded our already high expectations. Wilian and Vander are the nicest guys and we knew from the moment we met them that they were the ones for the job.",
    name: "Mike S.",
    source: "Angi Verified",
  },
  {
    quote:
      "This is the best painting company I have ever worked with. Their work is pristine.",
    name: "Verified Homeowner",
    source: "Angi, Full Exterior",
  },
  {
    quote:
      "I could not be happier with the work that Color Matters did for me!! The owner was prompt in getting back to me when I initially contacted him, and they were able to get to our job within a few weeks.",
    name: "Amy R.",
    source: "Angi Verified",
  },
];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0.2 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-terra-deep">
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-display text-3xl font-bold leading-[1.08] sm:text-4xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-3 max-w-xl text-base ${dark ? "text-white/75" : "text-muted"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-amber-400 text-amber-400`} />
      ))}
    </span>
  );
}

export default function Home() {
  const [showBar, setShowBar] = useState(false);
  const [estimateVisible, setEstimateVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Smart-hide the sticky mobile bar while the estimate wizard (or its
     confirmation card) is on screen, so it never covers the wizard's
     Continue button or doubles the Call or Text buttons. */
  useEffect(() => {
    const el = document.getElementById("estimate");
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setEstimateVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-alabaster pb-24 text-ink md:pb-0">
      {/* ======================= STICKY HEADER ======================= */}
      <header className="sticky top-0 z-50 border-b border-line bg-alabaster/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <a href="#top" aria-label="Color Matters Painting: back to top">
            <Logo />
          </a>
          <nav className="hidden items-center gap-5 whitespace-nowrap text-sm font-medium text-muted md:flex lg:gap-7" aria-label="Primary">
            <a href="#services" className="transition-colors hover:text-navy">Services</a>
            <a href="#process" className="transition-colors hover:text-navy">Our Process</a>
            <a href="#reviews" className="transition-colors hover:text-navy">Reviews</a>
            <a href="#service-area" className="transition-colors hover:text-navy">Service Area</a>
            <a href="#contact" className="transition-colors hover:text-navy">Contact</a>
          </nav>
          <a
            href={PHONE_TEL}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-terra px-3 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(217,93,36,0.8)] transition-colors hover:bg-terra-deep md:px-4"
          >
            <Phone className="hidden h-4 w-4 md:block" />
            Call Now
          </a>
        </div>
      </header>

      {/* ======================= HERO ======================= */}
      <section id="top" className="relative flex min-h-[85svh] flex-col justify-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMG}
          alt="A freshly painted white colonial home in Massachusetts with a blue front door"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/85 to-navy-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-28">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-white backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-terra-light" />
              EST. 2006 • BBB A+ ACCREDITED • 3-YEAR WARRANTY
            </span>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-6xl">
              Flawless Residential &amp; Commercial Painting Across{" "}
              <span className="text-terra-light">MetroWest Massachusetts</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
              20 years of meticulous prep, carpentry repair, and lasting
              finishes. Every job is backed by a 3-year workmanship warranty
              and 152+ five-star Angi reviews.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#estimate"
                className="group flex items-center justify-center gap-2 rounded-full bg-terra px-6 py-4 text-base font-bold text-white shadow-[0_14px_36px_-10px_rgba(217,93,36,0.8)] transition-colors hover:bg-terra-deep"
              >
                <Paintbrush className="h-5 w-5" />
                Get a Free Estimate
              </a>
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/40 px-6 py-4 text-base font-bold text-white backdrop-blur transition-colors hover:border-white/60 hover:bg-black/60"
              >
                <Phone className="h-5 w-5" />
                Text or Call {PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================= TRUST STRIP ======================= */}
      <section className="border-b border-line bg-navy px-5 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-5 sm:gap-x-6">
          {[
            { value: "20 Years", label: "in Business" },
            { value: "5.0★ Angi", label: "152 Reviews" },
            { value: "BBB A+", label: "Accredited" },
            { value: "3-Year", label: "Warranty" },
            { value: "Fully", label: "Insured" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <p className="whitespace-nowrap font-display text-lg font-extrabold leading-none text-white sm:text-xl">
                {s.value}
              </p>
              <p className="mt-1.5 text-[11px] leading-tight text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= SERVICES ======================= */}
      <section id="services" className="scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            eyebrow="What we do"
            title="Painting, refinishing, and repair for homes and businesses."
            sub="An 8-person dedicated crew, led by Wilian Ferreira. Every job starts with prep and repair, and ends with a finish that lasts."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={(i % 3) * 0.08}>
                  <div className="h-full rounded-2xl border border-line bg-cream p-6 transition-colors hover:border-terra/50">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-terra/10 text-terra">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.copy}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} className="mt-4">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={INTERIOR_IMG}
                alt="A freshly painted bright living room with a white fireplace and clean trim"
                className="h-52 w-full object-cover sm:h-64"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/15 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-lg font-bold text-white">
                Freshly painted living spaces. Crisp trim. Furniture protected.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= OUR 4-STEP PROCESS ======================= */}
      <section id="process" className="scroll-mt-24 border-y border-line bg-cream px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div>
              <SectionHead
                eyebrow="Our 4-Step Process"
                title="How every job runs."
                sub="The same careful process on every home, from the first walkthrough to the final one."
              />
              <div className="mt-8 space-y-6">
                {PROCESS_STEPS.map((s, i) => (
                  <Reveal key={s.n} delay={i * 0.06}>
                    <div className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-extrabold text-white">
                        {s.n}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy">{s.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{s.copy}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.1} className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HOUSE_IMG}
                  alt="A freshly painted white clapboard home with dark shutters and a brick walkway"
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ======================= ESTIMATE WIZARD ======================= */}
      <section id="estimate" className="scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <SectionHead
            eyebrow="Free estimate"
            title="Get your free estimate."
            sub="Tell us about the project, add photos if you have them, and Wilian's team will reach out to schedule your free on-site estimate."
          />
          <Reveal delay={0.1} className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PAINTER_IMG}
                alt="A professional painter rolling fresh paint onto an exterior wall"
                className="h-44 w-full object-cover sm:h-52"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="mt-4">
            <EstimateWizard />
          </Reveal>
        </div>
      </section>

      {/* ======================= REVIEWS ======================= */}
      <section id="reviews" className="scroll-mt-24 border-y border-line bg-cream px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              eyebrow="Verified reviews"
              title="What homeowners say."
            />
            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-2 rounded-full border border-line bg-alabaster px-4 py-2.5">
                  <Stars />
                  <span className="text-sm font-bold text-navy">5.0</span>
                  <span className="text-sm text-muted">Angi · 152 Reviews</span>
                </span>
                <span className="flex items-center gap-2 rounded-full border border-line bg-alabaster px-4 py-2.5">
                  <Stars />
                  <span className="text-sm font-bold text-navy">5.0</span>
                  <span className="text-sm text-muted">Houzz · 11 Reviews</span>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-8">
            <figure className="rounded-2xl border border-line bg-alabaster p-6 sm:p-8">
              <Stars className="h-5 w-5" />
              <blockquote className="mt-4 font-display text-xl font-bold leading-snug text-navy sm:text-2xl">
                &ldquo;I have only good things to say about my experience with
                Color Matters Painting. I recently had my kitchen and living
                room repainted and they did a stellar job.&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terra/10 font-display text-sm font-bold text-terra">
                  ES
                </span>
                <span>
                  <span className="block text-sm font-bold text-navy">Elizabeth S.</span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <BadgeCheck className="h-3.5 w-3.5 text-terra" /> BBB Verified
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06}>
                <figure className="flex h-full flex-col rounded-2xl border border-line bg-alabaster p-6">
                  <Stars />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terra/10 font-display text-xs font-bold text-terra">
                      {r.name.split(" ").map((w) => w[0]).join("")}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-navy">{r.name}</span>
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <BadgeCheck className="h-3.5 w-3.5 text-terra" /> {r.source}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= SERVICE AREA ======================= */}
      <section id="service-area" className="scroll-mt-24 bg-navy px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            dark
            eyebrow="Service area"
            title="Serving MetroWest and Greater Boston."
            sub="Based in Marlborough, MA. We paint homes and businesses across these towns and the surrounding area."
          />
          <Reveal delay={0.1} className="mt-8">
            <div className="flex flex-wrap gap-2.5">
              {TOWNS.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-terra-light" /> {t}
                </span>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-sm text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terra-light" />
              Middlesex, Norfolk, Suffolk, Plymouth, and Bristol Counties.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ======================= FINAL CTA BAND ======================= */}
      <section className="relative overflow-hidden px-5 py-14 sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CABINETS_IMG}
          alt="A bright kitchen with freshly refinished white cabinets and brass hardware"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/60" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl">
              Ready for a <span className="text-terra-light">fresh coat?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base text-white/85">
              Get a free on-site estimate. Call or text (508) 215-6701, or send
              your project through the form.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="#estimate"
                className="flex items-center justify-center gap-2 rounded-full bg-terra px-6 py-4 text-base font-bold text-white shadow-[0_14px_36px_-10px_rgba(217,93,36,0.8)] transition-colors hover:bg-terra-deep"
              >
                <Paintbrush className="h-5 w-5" /> Get a Free Estimate
              </a>
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/40 px-6 py-4 text-base font-bold text-white backdrop-blur transition-colors hover:border-white/60"
              >
                <Phone className="h-5 w-5" /> Call or Text {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ======================= FOOTER ======================= */}
      <footer id="contact" className="scroll-mt-24 bg-navy-deep px-5 pb-10 pt-14 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <div>
                <Logo dark />
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                  Led by Wilian Ferreira, Founder and VP. Serving MetroWest and
                  Greater Boston since 2006. 20 years, 3,000+ satisfied
                  homeowners, and an 8-person dedicated crew.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "BBB A+ Accredited (since 2016)",
                    "Fully Insured",
                    "3-Year Workmanship Warranty",
                  ].map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80"
                    >
                      <CircleCheck className="h-3.5 w-3.5 text-terra-light" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-terra-light">
                  Call or Text Today
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {PHONE_DISPLAY}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Free on-site estimates. Call or text anytime and Wilian&apos;s
                  team will get back to you.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={PHONE_TEL}
                    className="flex items-center justify-center gap-2 rounded-full bg-terra px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-terra-deep"
                  >
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a
                    href={PHONE_SMS}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/40"
                  >
                    <MessageSquareText className="h-4 w-4" /> Text Us
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  Marlborough, Framingham, Wellesley, Weston, Newton, Natick,
                  Sudbury, Arlington, Milton, Holliston, and surrounding
                  Greater Boston towns.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-center">
            <p className="text-xs text-white/70">
              © 2026 Color Matters Painting, Inc. All rights reserved.
            </p>
            <p className="mt-2 text-[11px] tracking-wide text-white/60">
              Custom Mobile Preview • Built for Color Matters Painting
            </p>
          </div>
        </div>
      </footer>

      {/* ======================= STICKY MOBILE BOTTOM BAR ======================= */}
      <AnimatePresence>
        {showBar && !estimateVisible && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-alabaster/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_-12px_rgba(20,33,61,0.25)] backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full bg-terra px-4 py-3.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={PHONE_SMS}
                className="flex items-center justify-center gap-2 rounded-full bg-navy px-4 py-3.5 text-sm font-bold text-white"
              >
                <MessageSquareText className="h-4 w-4" /> Text Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
