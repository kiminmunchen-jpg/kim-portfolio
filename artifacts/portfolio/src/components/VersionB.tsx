import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import kimCartoon from "../assets/kim-portrait.png";
import { projects } from "../data/projects";
import { skillsData } from "../data/skills";

/* -------------------------------------------------------------------------- */
/*  Editorial / luxury variant of the portfolio.                              */
/*  Shares content with VersionA but presents it as a magazine spread:        */
/*  serif display type, cream-on-ink palette, illustrated portrait that       */
/*  parallaxes, mouse-tracked glow, scroll-pinned numbered project list.      */
/* -------------------------------------------------------------------------- */

const ACCENT = "#e7cba0"; // champagne
const INK = "#0b0b0d";    // deep ink
const CREAM = "#f4ede2";

const sections = [
  { id: "b-intro", label: "Index" },
  { id: "b-portrait", label: "Portrait" },
  { id: "b-craft", label: "Craft" },
  { id: "b-work", label: "Work" },
  { id: "b-method", label: "Method" },
  { id: "b-contact", label: "Contact" },
];

export function VersionB() {
  const [active, setActive] = useState("b-intro");

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 240) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background: INK,
        color: CREAM,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* film-grain layer */}
      <div className="pointer-events-none fixed inset-0 z-[55] opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <BNav active={active} />

      <BHero />
      <BTicker />
      <BPortrait />
      <BCraft />
      <BWork />
      <BMethod />
      <BContact />

      <footer
        className="relative border-t py-10 text-center text-xs uppercase tracking-[0.35em]"
        style={{ borderColor: "rgba(244,237,226,0.08)", color: "rgba(244,237,226,0.4)" }}
      >
        Kim Andersson · Edition B · MMXXVI
      </footer>
    </div>
  );
}

/* ------------------------------- Top Nav --------------------------------- */
function BNav({ active }: { active: string }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 pt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.3em]">
        <a
          href="#b-intro"
          className="pointer-events-auto font-medium"
          style={{ color: CREAM, fontFamily: "'Instrument Serif', serif", textTransform: "none", fontSize: "1.15rem", letterSpacing: 0 }}
        >
          K<span style={{ color: ACCENT }}>·</span>A
        </a>
        <nav className="hidden md:flex items-center gap-8 pointer-events-auto">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group relative inline-flex items-center gap-2 transition-colors"
              style={{ color: active === s.id ? CREAM : "rgba(244,237,226,0.45)" }}
            >
              <span className="font-mono" style={{ color: active === s.id ? ACCENT : "rgba(244,237,226,0.3)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{s.label}</span>
            </a>
          ))}
        </nav>
        <div className="hidden md:block pointer-events-auto" style={{ color: "rgba(244,237,226,0.4)" }}>
          Stockholm · Available
        </div>
      </div>
    </header>
  );
}

/* ------------------------------- Hero ------------------------------------ */
function BHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // mouse-tracked glow
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const mxs = useSpring(mx, { stiffness: 60, damping: 20 });
  const mys = useSpring(my, { stiffness: 60, damping: 20 });

  return (
    <section
      id="b-intro"
      ref={ref}
      className="relative min-h-[100dvh] flex items-end overflow-hidden pt-32 pb-20"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      {/* mouse-tracked aura */}
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useTransform([mxs, mys], ([x, y]: any) =>
            `radial-gradient(600px circle at ${x}% ${y}%, rgba(231,203,160,0.10), transparent 60%)`),
        }}
      />

      {/* portrait — blended into bg */}
      <motion.img
        src={kimCartoon}
        alt=""
        aria-hidden
        style={{ y: portraitY, scale: portraitScale }}
        className="absolute right-[-6%] top-[6%] w-[58vw] max-w-[820px] min-w-[420px] select-none pointer-events-none"
        // Mix blends the warm illustration tones with the ink background and
        // a low opacity makes it feel like a watermark rather than a sticker.
        // The accent color underlay (below) gives it a hint of champagne wash.
      />
      <div
        aria-hidden
        className="absolute right-[-6%] top-[6%] w-[58vw] max-w-[820px] min-w-[420px] aspect-square pointer-events-none"
        style={{
          background: `radial-gradient(closest-side, rgba(231,203,160,0.18), transparent 70%)`,
          mixBlendMode: "screen",
          filter: "blur(20px)",
        }}
      />
      {/* foreground crisp portrait, smaller, anchored bottom-right for "pop" */}
      <motion.img
        src={kimCartoon}
        alt="Illustrated portrait of Kim Andersson"
        style={{ y: portraitY }}
        className="absolute right-[2%] md:right-[6%] bottom-[-4%] w-[44vw] max-w-[560px] min-w-[300px] drop-shadow-[0_30px_80px_rgba(0,0,0,0.6)] pointer-events-none select-none"
      />

      <motion.div
        style={{ y }}
        className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-12"
      >
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-7">
            <div className="flex items-center gap-3 mb-10 text-[10px] uppercase tracking-[0.4em]" style={{ color: "rgba(244,237,226,0.5)" }}>
              <span className="inline-block w-8 h-px" style={{ background: ACCENT }} />
              Edition B · Vol. I
              <span className="font-mono" style={{ color: ACCENT }}>№ 026</span>
            </div>

            <RevealHeadline />

            <p className="mt-10 max-w-xl text-base md:text-lg leading-relaxed" style={{ color: "rgba(244,237,226,0.7)" }}>
              A performance marketer with the mind of an engineer. I design,
              measure and ship the kind of digital systems that quietly compound
              — the ones a business actually feels six months later.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <a
                href="#b-work"
                className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs uppercase tracking-[0.25em] transition-colors"
                style={{ background: CREAM, color: INK }}
              >
                Selected work
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#b-contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs uppercase tracking-[0.25em] border transition-colors"
                style={{ borderColor: "rgba(244,237,226,0.2)", color: CREAM }}
              >
                Commission
              </a>
            </div>
          </div>

          <div className="hidden md:block col-span-5" />
        </div>

        {/* corner ornaments */}
        <div className="absolute left-6 lg:left-12 bottom-6 text-[10px] uppercase tracking-[0.4em] flex items-center gap-3" style={{ color: "rgba(244,237,226,0.35)" }}>
          <span>scroll</span>
          <span className="w-10 h-px" style={{ background: "rgba(244,237,226,0.3)" }} />
        </div>
        <div className="absolute right-6 lg:right-12 bottom-6 text-[10px] uppercase tracking-[0.4em] font-mono" style={{ color: "rgba(244,237,226,0.4)" }}>
          59° 19′ N · 18° 04′ E
        </div>
      </motion.div>
    </section>
  );
}

function RevealHeadline() {
  const lines = [
    ["Marketing", "that"],
    ["actually", { italic: "ships." }],
  ];
  return (
    <h1
      className="font-light leading-[0.95] text-[14vw] md:text-[8.5vw] lg:text-[7.5rem] tracking-[-0.03em]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden">
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.15 + li * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            {line.map((w: any, wi) =>
              typeof w === "string" ? (
                <span key={wi} className="mr-[0.25em]">{w}</span>
              ) : (
                <span
                  key={wi}
                  className="mr-[0.25em] italic"
                  style={{ color: ACCENT, fontFamily: "'Instrument Serif', serif", fontWeight: 400 }}
                >
                  {w.italic}
                </span>
              )
            )}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/* ----------------------------- Marquee ticker ---------------------------- */
function BTicker() {
  const items = [
    "Performance Marketing",
    "Front-End Engineering",
    "CRO · A/B Testing",
    "SEO Architecture",
    "Marketing Automation",
    "Analytics · Product",
    "B.Sc. Computer Science",
  ];
  const row = [...items, ...items];
  return (
    <div
      className="border-y py-5 overflow-hidden"
      style={{ borderColor: "rgba(244,237,226,0.08)", background: "rgba(244,237,226,0.02)" }}
    >
      <motion.div
        className="flex gap-12 whitespace-nowrap will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="text-sm uppercase tracking-[0.25em] flex items-center gap-12"
            style={{ color: "rgba(244,237,226,0.5)" }}
          >
            {t}
            <span style={{ color: ACCENT }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ------------------------------- Portrait -------------------------------- */
function BPortrait() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="b-portrait"
      ref={ref as any}
      className="relative py-32 md:py-44 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          style={{ y }}
          className="md:col-span-5 relative"
        >
          <div
            className="relative aspect-[4/5] rounded-[2px] overflow-hidden"
            style={{
              background: `linear-gradient(180deg, rgba(231,203,160,0.12), rgba(231,203,160,0.02))`,
              border: "1px solid rgba(231,203,160,0.15)",
            }}
          >
            <img
              src={kimCartoon}
              alt="Illustrated portrait of Kim Andersson"
              className="absolute inset-0 w-full h-full object-cover object-top scale-110"
            />
            {/* duotone wash */}
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(11,11,13,0.0) 40%, ${INK} 100%)` }} />
            <div className="absolute left-4 bottom-4 right-4 text-[10px] uppercase tracking-[0.3em] font-mono flex justify-between" style={{ color: "rgba(244,237,226,0.6)" }}>
              <span>Plate I</span>
              <span style={{ color: ACCENT }}>K · Andersson</span>
            </div>
          </div>
        </motion.div>

        <div className="md:col-span-7">
          <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
            <span className="font-mono" style={{ color: ACCENT }}>01</span>
            <span className="w-8 h-px" style={{ background: ACCENT }} />
            On the record
          </div>
          <h2
            className="font-light text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] mb-10"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Half growth operator,{" "}
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
              half practitioner.
            </span>
          </h2>
          <div className="space-y-6 text-base md:text-lg leading-relaxed max-w-xl" style={{ color: "rgba(244,237,226,0.72)" }}>
            <p>
              I started in code, fell into marketing, and never left the
              intersection. The result is a hybrid skill set that finds leverage
              where others see boundaries — between the brief and the build,
              between the dashboard and the deploy.
            </p>
            <p>
              Over a decade of work spans performance marketing, SEO, CRO,
              automation, analytics, product thinking and front-end execution.
              I'm equally comfortable framing a hypothesis, writing the SQL,
              shipping the React, and reading the lift.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { k: "+180%", v: "Organic traffic" },
              { k: "+34%", v: "Conversion rate" },
              { k: "10+", v: "Years shipping" },
            ].map((s) => (
              <div key={s.v}>
                <div
                  className="text-3xl md:text-4xl font-light"
                  style={{ fontFamily: "'Fraunces', serif", color: ACCENT }}
                >
                  {s.k}
                </div>
                <div className="text-[10px] uppercase tracking-[0.25em] mt-1" style={{ color: "rgba(244,237,226,0.5)" }}>
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Craft ----------------------------------- */
function BCraft() {
  return (
    <section id="b-craft" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>02</span>
          <span className="w-8 h-px" style={{ background: ACCENT }} />
          Disciplines
        </div>
        <h2
          className="font-light text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] mb-16 max-w-3xl"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Five disciplines,{" "}
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
            one operator.
          </span>
        </h2>

        <div className="divide-y" style={{ borderColor: "rgba(244,237,226,0.08)" }}>
          {skillsData.map((group, i) => (
            <CraftRow key={group.category} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CraftRow({ group, index }: { group: any; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="border-t"
      style={{ borderColor: "rgba(244,237,226,0.08)" }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-6 py-7 text-left group"
      >
        <div className="flex items-baseline gap-6 md:gap-10">
          <span className="font-mono text-xs" style={{ color: "rgba(244,237,226,0.4)" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="text-2xl md:text-4xl font-light tracking-[-0.01em] transition-colors group-hover:text-[var(--accent)]"
            style={{ fontFamily: "'Fraunces', serif", color: open ? ACCENT : CREAM, ["--accent" as any]: ACCENT }}
          >
            {group.category}
          </span>
        </div>
        <span
          className="flex items-center justify-center w-9 h-9 rounded-full border transition-colors"
          style={{ borderColor: open ? ACCENT : "rgba(244,237,226,0.2)", color: open ? ACCENT : CREAM }}
        >
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10 pl-0 md:pl-[5.5rem] grid md:grid-cols-2 gap-8 max-w-4xl">
              <p className="text-base leading-relaxed" style={{ color: "rgba(244,237,226,0.7)" }}>
                {group.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((s: string) => (
                  <span
                    key={s}
                    className="text-xs uppercase tracking-[0.2em] px-3 py-1.5 rounded-full"
                    style={{ border: "1px solid rgba(244,237,226,0.15)", color: "rgba(244,237,226,0.85)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* -------------------------------- Work ----------------------------------- */
function BWork() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = projects.find((p) => p.id === openId);

  return (
    <section id="b-work" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
              <span className="font-mono" style={{ color: ACCENT }}>03</span>
              <span className="w-8 h-px" style={{ background: ACCENT }} />
              Selected work
            </div>
            <h2
              className="font-light text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] max-w-3xl"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              The pieces that{" "}
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
                moved the number.
              </span>
            </h2>
          </div>
          <div className="text-xs uppercase tracking-[0.3em]" style={{ color: "rgba(244,237,226,0.4)" }}>
            {projects.length.toString().padStart(2, "0")} editions
          </div>
        </div>

        <ul
          className="border-t"
          style={{ borderColor: "rgba(244,237,226,0.1)" }}
          onMouseLeave={() => setHovered(null)}
        >
          {projects.map((p, i) => (
            <li
              key={p.id}
              className="border-b group relative"
              style={{ borderColor: "rgba(244,237,226,0.1)" }}
              onMouseEnter={() => setHovered(p.id)}
            >
              <button
                onClick={() => setOpenId(p.id)}
                className="w-full text-left grid grid-cols-12 items-center gap-6 py-7 md:py-8 transition-colors"
              >
                <span className="col-span-1 font-mono text-xs" style={{ color: "rgba(244,237,226,0.4)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="col-span-11 md:col-span-6 text-2xl md:text-4xl font-light tracking-[-0.01em] transition-transform"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    color: hovered === p.id ? ACCENT : CREAM,
                    transform: hovered === p.id ? "translateX(12px)" : "translateX(0)",
                    transitionProperty: "transform, color",
                    transitionDuration: "500ms",
                  }}
                >
                  {p.title}
                </span>
                <span
                  className="hidden md:block col-span-3 text-xs uppercase tracking-[0.25em]"
                  style={{ color: "rgba(244,237,226,0.55)" }}
                >
                  {p.tags.slice(0, 2).join(" · ")}
                </span>
                <span
                  className="hidden md:flex col-span-2 items-center justify-end gap-2 text-xs uppercase tracking-[0.25em]"
                  style={{ color: ACCENT }}
                >
                  {p.impact}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* hover-following preview thumbnail */}
              <AnimatePresence>
                {hovered === p.id && p.image && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden lg:block pointer-events-none absolute right-[20%] top-1/2 -translate-y-1/2 w-56 h-36 rounded-[2px] overflow-hidden z-10"
                    style={{ border: `1px solid ${ACCENT}` }}
                  >
                    <img src={p.image} alt="" className="w-full h-full object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
            onClick={() => setOpenId(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[2px] overflow-hidden"
              style={{ background: INK, border: `1px solid ${ACCENT}` }}
            >
              {open.image && (
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={open.image} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-8 md:p-12">
                <div className="text-[10px] uppercase tracking-[0.4em] mb-4" style={{ color: ACCENT }}>
                  {open.impact}
                </div>
                <h3
                  className="font-light text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] mb-6"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {open.title}
                </h3>
                <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: "rgba(244,237,226,0.75)" }}>
                  {open.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {open.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs uppercase tracking-[0.2em] px-3 py-1.5 rounded-full"
                      style={{ border: "1px solid rgba(244,237,226,0.15)", color: "rgba(244,237,226,0.8)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setOpenId(null)}
                className="absolute top-4 right-4 text-xs uppercase tracking-[0.3em] px-3 py-1.5 rounded-full"
                style={{ background: "rgba(244,237,226,0.1)", color: CREAM }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* -------------------------------- Method --------------------------------- */
function BMethod() {
  const steps = [
    { k: "I.", t: "Understand", d: "Sit with the problem. Find the constraint that everyone else has politely walked around." },
    { k: "II.", t: "Simplify", d: "Strip the experience to the act that actually creates value. Everything else is liability." },
    { k: "III.", t: "Build", d: "Ship a system, not a screen. Composable, observable, and kind to whoever inherits it." },
    { k: "IV.", t: "Measure", d: "Define the number before the launch. Read the lift honestly. Keep the wins, kill the rest." },
  ];
  return (
    <section id="b-method" className="relative py-32 md:py-44 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(231,203,160,0.06), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>04</span>
          <span className="w-8 h-px" style={{ background: ACCENT }} />
          Method
        </div>
        <h2
          className="font-light text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] mb-20 max-w-3xl"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          A quiet,{" "}
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
            repeatable
          </span>{" "}
          way of working.
        </h2>

        <ol className="grid md:grid-cols-2 gap-x-16 gap-y-14">
          {steps.map((s, i) => (
            <motion.li
              key={s.k}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative pl-16"
            >
              <span
                className="absolute left-0 top-0 text-3xl"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}
              >
                {s.k}
              </span>
              <h3
                className="text-2xl md:text-3xl font-light mb-3 tracking-[-0.01em]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {s.t}
              </h3>
              <p className="leading-relaxed max-w-md" style={{ color: "rgba(244,237,226,0.7)" }}>
                {s.d}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------- Contact -------------------------------- */
function BContact() {
  return (
    <section id="b-contact" className="relative py-32 md:py-44 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>05</span>
          <span className="w-8 h-px" style={{ background: ACCENT }} />
          Contact
        </div>

        <h2
          className="font-light text-5xl md:text-8xl leading-[0.95] tracking-[-0.03em] mb-16 max-w-5xl"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Have a number you'd{" "}
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
            like to move?
          </span>
        </h2>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 space-y-3">
            <a
              href="mailto:hello@kimandersson.dev"
              className="group flex items-center justify-between gap-6 py-6 border-t"
              style={{ borderColor: "rgba(244,237,226,0.12)" }}
            >
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] mb-2" style={{ color: "rgba(244,237,226,0.5)" }}>
                  Email
                </div>
                <div
                  className="text-2xl md:text-3xl font-light transition-colors"
                  style={{ fontFamily: "'Fraunces', serif", color: CREAM }}
                >
                  hello@kimandersson.dev
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: ACCENT }} />
            </a>
            <a
              href="https://linkedin.com/in/kimandersson"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-6 py-6 border-t border-b"
              style={{ borderColor: "rgba(244,237,226,0.12)" }}
            >
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] mb-2" style={{ color: "rgba(244,237,226,0.5)" }}>
                  LinkedIn
                </div>
                <div
                  className="text-2xl md:text-3xl font-light"
                  style={{ fontFamily: "'Fraunces', serif", color: CREAM }}
                >
                  /in/kimandersson
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: ACCENT }} />
            </a>

            <p className="pt-6 max-w-md leading-relaxed" style={{ color: "rgba(244,237,226,0.65)" }}>
              For recruiters and hiring managers — happy to share a CV, walk
              through case studies in detail, or jump on a short intro call.
              Replies within 24 hours.
            </p>
          </div>

          <div className="md:col-span-5 relative">
            <div
              className="relative aspect-square rounded-full overflow-hidden mx-auto max-w-[420px]"
              style={{
                background: `radial-gradient(closest-side, rgba(231,203,160,0.18), transparent 75%)`,
              }}
            >
              <img
                src={kimCartoon}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover object-top scale-110"
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `radial-gradient(closest-side, transparent 55%, ${INK} 80%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
