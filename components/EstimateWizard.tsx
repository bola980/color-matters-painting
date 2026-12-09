"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  ChevronRight,
  CircleCheck,
  Hammer,
  Home,
  ImagePlus,
  Mail,
  MessageSquareText,
  Paintbrush,
  Phone,
  RotateCcw,
  Trees,
  UtensilsCrossed,
  X,
} from "lucide-react";

const PROJECT_TYPES = [
  { id: "Exterior Painting", label: "Exterior Painting", icon: Home },
  { id: "Interior Painting", label: "Interior Painting", icon: Paintbrush },
  { id: "Kitchen Cabinets", label: "Kitchen Cabinets", icon: UtensilsCrossed },
  { id: "Deck / Staining", label: "Deck / Staining", icon: Trees },
  { id: "Carpentry / Commercial", label: "Carpentry / Commercial", icon: Hammer },
] as const;

const SCOPES = [
  "1-2 Rooms",
  "Whole Floor",
  "Full Exterior",
  "Cabinets",
  "Whole Building",
] as const;

const TIMELINES = [
  { id: "ASAP", label: "ASAP", desc: "Ready to start now" },
  { id: "This Month", label: "This Month", desc: "Within the next few weeks" },
  { id: "Planning Ahead", label: "Planning Ahead", desc: "Gathering quotes for later" },
] as const;

const CONTACT_METHODS = [
  { id: "Text", label: "Text", icon: MessageSquareText },
  { id: "Call", label: "Call", icon: Phone },
  { id: "Email", label: "Email", icon: Mail },
] as const;

type ProjectType = (typeof PROJECT_TYPES)[number]["id"];
type Timeline = (typeof TIMELINES)[number]["id"];
type ContactMethod = (typeof CONTACT_METHODS)[number]["id"];

type PhotoItem = { url: string; name: string };

const STEPS = [
  { n: 1, label: "Project" },
  { n: 2, label: "Photos & Timing" },
  { n: 3, label: "Contact" },
];

const PHONE_TEL = "tel:+15082156701";
const PHONE_SMS = "sms:+15082156701";
const PHONE_DISPLAY = "(508) 215-6701";
const MAX_PHOTOS = 6;

function isValidPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

function isValidEmail(raw: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

const inputCls =
  "mt-2 w-full rounded-xl border border-line bg-alabaster px-4 py-3.5 text-base text-ink placeholder:text-muted-light outline-none transition-colors focus:border-terra focus:ring-1 focus:ring-terra";

export default function EstimateWizard() {
  const reduce = useReducedMotion();
  const stepMotion = {
    initial: { opacity: 0, x: reduce ? 0 : 28 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: reduce ? 0 : -28 },
    transition: { duration: reduce ? 0.15 : 0.28, ease: [0.22, 1, 0.36, 1] as const },
  };
  const [step, setStep] = useState<1 | 2 | 3 | "done">(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [project, setProject] = useState<ProjectType | null>(null);
  const [scope, setScope] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<Timeline>("This Month");
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [name, setName] = useState("");
  const [town, setTown] = useState("");
  const [contact, setContact] = useState("");
  const [method, setMethod] = useState<ContactMethod>("Text");
  const [touched, setTouched] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Revoke object URLs on unmount so we never leak them.
  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step1Valid = project !== null && scope !== null;
  const contactValid = isValidPhone(contact) || isValidEmail(contact);
  const step3Valid =
    name.trim().length > 0 && town.trim().length > 0 && contactValid;

  function onFiles(files: FileList | null) {
    if (!files) return;
    const next: PhotoItem[] = [];
    for (const file of Array.from(files)) {
      if (photos.length + next.length >= MAX_PHOTOS) break;
      if (!file.type.startsWith("image/")) continue;
      next.push({ url: URL.createObjectURL(file), name: file.name });
    }
    if (next.length > 0) setPhotos((prev) => [...prev, ...next]);
    if (fileRef.current) fileRef.current.value = "";
  }

  function removePhoto(url: string) {
    setPhotos((prev) => prev.filter((p) => p.url !== url));
    URL.revokeObjectURL(url);
  }

  function goTo(next: 1 | 2 | 3) {
    setDirection(next > (step as number) ? 1 : -1);
    setStep(next);
  }

  function reset() {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setProject(null);
    setScope(null);
    setTimeline("This Month");
    setName("");
    setTown("");
    setContact("");
    setMethod("Text");
    setTouched(false);
    setDirection(1);
    setStep(1);
  }

  function handleSend() {
    setTouched(true);
    if (!step3Valid) return;
    setStep("done");
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-cream shadow-[0_24px_60px_-28px_rgba(20,33,61,0.35)]">
      {/* Progress header */}
      <div className="border-b border-line bg-alabaster px-5 pb-4 pt-5 sm:px-6">
        <div className="flex items-center justify-between">
          <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-terra-deep">
            Free Estimate
          </p>
          <span className="rounded-full bg-terra/10 px-2.5 py-1 text-[11px] font-semibold text-terra-deep">
            {step === "done" ? "Request sent" : `Step ${step} of 3`}
          </span>
        </div>

        {/* Stepper */}
        <div className="mt-4 flex items-start">
          {STEPS.map((s, i) => {
            const done = step === "done" || (typeof step === "number" && step > s.n);
            const active = step === s.n;
            return (
              <div key={s.n} className="flex flex-1 items-start last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-colors ${
                      done || active
                        ? "border-terra bg-terra text-white"
                        : "border-line bg-cream text-muted-light"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    {done ? <Check className="h-4 w-4" strokeWidth={3} /> : s.n}
                  </div>
                  <span
                    className={`mt-1.5 whitespace-nowrap text-[11px] font-medium ${
                      active || done ? "text-navy" : "text-muted-light"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`mx-2 mt-[17px] h-px flex-1 transition-colors ${
                      done ? "bg-terra" : "bg-line"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-5 py-6 sm:px-6">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              {...stepMotion}

            >
              <h3 className="font-display text-xl font-bold text-navy">
                What are we painting?
              </h3>
              <p className="mt-1 text-sm text-muted">
                Pick your project type, then the approximate scope.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                Project type
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {PROJECT_TYPES.map((p) => {
                  const Icon = p.icon;
                  const selected = project === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProject(p.id)}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-terra bg-terra/10 text-navy shadow-[0_0_0_1px_#d95d24]"
                          : "border-line bg-alabaster text-muted hover:border-terra/50 hover:text-navy"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          selected ? "bg-terra text-white" : "bg-navy/5 text-navy"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="text-sm font-semibold">{p.label}</span>
                      {selected && (
                        <Check className="ml-auto h-4 w-4 shrink-0 text-terra" strokeWidth={3} />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                Approximate scope
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SCOPES.map((s) => {
                  const selected = scope === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setScope(s)}
                      aria-pressed={selected}
                      className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                        selected
                          ? "border-terra bg-terra/10 text-navy shadow-[0_0_0_1px_#d95d24]"
                          : "border-line bg-alabaster text-muted hover:border-terra/50 hover:text-navy"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-terra" strokeWidth={3} />}
                      {s}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => step1Valid && goTo(2)}
                  disabled={!step1Valid}
                  className="group flex items-center gap-2 rounded-full bg-terra px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(217,93,36,0.7)] transition-colors hover:bg-terra-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  Continue
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
              {!step1Valid && (
                <p className="mt-3 text-right text-xs text-muted-light">
                  Select a project type and a scope to continue.
                </p>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              {...stepMotion}

            >
              <h3 className="font-display text-xl font-bold text-navy">
                Photos &amp; timing
              </h3>
              <p className="mt-1 text-sm text-muted">
                Add photos of the rooms or exterior if you have them, and tell
                us when you would like the work done.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                Photos <span className="normal-case tracking-normal text-muted">(optional)</span>
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => onFiles(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2.5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-alabaster px-4 py-6 text-center transition-colors hover:border-terra/60 hover:bg-terra/5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy">
                  <ImagePlus className="h-5 w-5" />
                </span>
                <span className="mt-2.5 text-sm font-semibold text-navy">
                  Tap to add photos
                </span>
                <span className="mt-0.5 text-xs text-muted-light">
                  JPG or PNG · up to {MAX_PHOTOS} photos · {photos.length} added
                </span>
              </button>

              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {photos.map((p) => (
                    <div key={p.url} className="group relative aspect-square overflow-hidden rounded-lg border border-line bg-alabaster">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.url}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(p.url)}
                        aria-label={`Remove ${p.name}`}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur transition-colors hover:bg-terra"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                Preferred timeline
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {TIMELINES.map((t) => {
                  const selected = timeline === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(t.id)}
                      aria-pressed={selected}
                      className={`rounded-xl border px-3 py-3.5 text-left transition-colors ${
                        selected
                          ? "border-terra bg-terra/10 shadow-[0_0_0_1px_#d95d24]"
                          : "border-line bg-alabaster hover:border-terra/50"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                        <CalendarClock className="h-4 w-4 shrink-0 text-terra" />
                        {t.label}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-muted">
                        {t.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className="flex items-center gap-1.5 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-muted transition-colors hover:border-navy/30 hover:text-navy"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => goTo(3)}
                  className="group flex items-center gap-2 rounded-full bg-terra px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(217,93,36,0.7)] transition-colors hover:bg-terra-deep"
                >
                  Continue
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              {...stepMotion}

            >
              <h3 className="font-display text-xl font-bold text-navy">
                Where do we reach you?
              </h3>
              <p className="mt-1 text-sm text-muted">
                Wilian&apos;s team will reach out to schedule your free on-site
                estimate.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="wz-name" className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                    Your name
                  </label>
                  <input
                    id="wz-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    className={inputCls}
                  />
                  {touched && name.trim().length === 0 && (
                    <p className="mt-1.5 text-xs text-terra-deep">Please enter your name.</p>
                  )}
                </div>
                <div>
                  <label htmlFor="wz-town" className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                    Town / ZIP
                  </label>
                  <input
                    id="wz-town"
                    type="text"
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    placeholder="e.g. Wellesley, 02481"
                    autoComplete="postal-code"
                    className={inputCls}
                  />
                  {touched && town.trim().length === 0 && (
                    <p className="mt-1.5 text-xs text-terra-deep">Please enter your town or ZIP.</p>
                  )}
                </div>
                <div>
                  <label htmlFor="wz-contact" className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                    Phone or email
                  </label>
                  <input
                    id="wz-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="(508) 555-0123 or you@email.com"
                    autoComplete="tel"
                    inputMode="email"
                    className={inputCls}
                  />
                  {touched && contact.length > 0 && !contactValid && (
                    <p className="mt-1.5 text-xs text-terra-deep">
                      Enter a valid 10-digit phone number or an email address.
                    </p>
                  )}
                  {touched && contact.length === 0 && (
                    <p className="mt-1.5 text-xs text-terra-deep">
                      Please enter a phone number or an email address.
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-light">
                    Preferred contact method
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2.5">
                    {CONTACT_METHODS.map((m) => {
                      const Icon = m.icon;
                      const selected = method === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMethod(m.id)}
                          aria-pressed={selected}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3.5 text-sm font-semibold transition-colors ${
                            selected
                              ? "border-terra bg-terra/10 text-navy shadow-[0_0_0_1px_#d95d24]"
                              : "border-line bg-alabaster text-muted hover:border-terra/50 hover:text-navy"
                          }`}
                        >
                          <Icon className="h-4 w-4 text-terra" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(2)}
                  className="flex items-center gap-1.5 rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-muted transition-colors hover:border-navy/30 hover:text-navy"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={handleSend}
                  className="flex items-center gap-2 rounded-full bg-terra px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(217,93,36,0.7)] transition-colors hover:bg-terra-deep"
                >
                  Send Estimate Request
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-muted-light">
                Your photos stay on your phone until you send them. We only use
                your contact info to reach you about the estimate.
              </p>
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : -12 }}
              transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: reduce ? 1 : 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terra/10 text-terra"
              >
                <CircleCheck className="h-8 w-8" strokeWidth={2} />
              </motion.div>
              <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                Thank you
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Thank you. Wilian&apos;s team at Color Matters Painting will
                reach out promptly to schedule your free on-site estimate.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-line bg-alabaster text-left">
                {[
                  ["Project", project ?? "Not set"],
                  ["Scope", scope ?? "Not set"],
                  ["Timeline", timeline],
                  ["Photos", photos.length > 0 ? `${photos.length} photo${photos.length > 1 ? "s" : ""} attached` : "None attached"],
                  ["Name", name.trim()],
                  ["Town / ZIP", town.trim()],
                  ["Contact", contact.trim()],
                  ["Reach me by", method],
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className={`flex items-start justify-between gap-4 px-4 py-3 text-sm ${
                      i > 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <span className="shrink-0 text-muted-light">{label}</span>
                    <span className="text-right font-medium text-navy">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PHONE_TEL}
                  className="flex items-center justify-center gap-2 rounded-full bg-terra px-4 py-4 text-sm font-bold whitespace-nowrap text-white shadow-[0_10px_30px_-10px_rgba(217,93,36,0.7)] transition-colors hover:bg-terra-deep"
                >
                  <Phone className="h-4 w-4 shrink-0" /> Call {PHONE_DISPLAY}
                </a>
                <a
                  href={PHONE_SMS}
                  className="flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-navy px-4 py-4 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-navy-soft"
                >
                  <MessageSquareText className="h-4 w-4 shrink-0" /> Text Us
                </a>
              </div>
              <p className="mt-2 text-xs text-muted-light">
                Prefer to talk now? Call or text (508) 215-6701.
              </p>

              <button
                type="button"
                onClick={reset}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-navy"
              >
                <RotateCcw className="h-4 w-4" /> Start a new estimate
              </button>
              <span className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-light">
                Your photos were previewed locally only. Nothing was uploaded to a server.
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
