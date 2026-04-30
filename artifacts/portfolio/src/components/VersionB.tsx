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
import kimPortrait from "../assets/kim-portrait.png";
import kimFrontPortrait from "../assets/kim-front-portrait.png";
import kimPortraitCutout from "../assets/kim-portrait-cutout-clean.png";
import contactPortrait from "../assets/kim_contact.png";
import { projects } from "../data/projects";
import { skillsData } from "../data/skills";
import MobileHero from "./mobile/MobileHero";
import MobileNav from "./mobile/MobileNav";
import MobileTicker from "./mobile/MobileTicker";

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

const tickerItems = [
  "Performance Marketing & Growth Systems",
  "Automation & Workflow Engineering",
  "Front-End Development",
  "Data Analysis & Power BI",
  "CRO & A/B Testing",
  "SEO & Technical Architecture",
  "Bidding Logic & Performance Optimization",
  "CRM & Lifecycle Marketing",
  "Product Ownership & Platform Thinking",
  "UX & Funnel Optimization",
  "KPI Systems & Decision Frameworks",
  "Cross-functional Leadership",
  "B.Sc. Computer Science",
];

function getVisibleElementById(id: string) {
  const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${id}`));
  return matches.find((el) => window.getComputedStyle(el).display !== "none") ?? matches[0] ?? null;
}

export function VersionB() {
  const [active, setActive] = useState("b-intro");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fixedTickerVisible, setFixedTickerVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0].id;
      for (const s of sections) {
        const el = getVisibleElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 240) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const hero = getVisibleElementById("b-intro");
      const ticker = getVisibleElementById("b-ticker");
      const portrait = getVisibleElementById("b-portrait");
      const atTop = window.scrollY <= 8;

      if (atTop) {
        setFixedTickerVisible(false);
        return;
      }

      if (ticker && window.getComputedStyle(ticker).display !== "none") {
        const tickerBottom = ticker.offsetTop + ticker.offsetHeight;
        setFixedTickerVisible(window.scrollY >= tickerBottom - 24);
      } else if (portrait) {
        setFixedTickerVisible(window.scrollY >= portrait.offsetTop - 24);
      } else if (hero) {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        setFixedTickerVisible(window.scrollY >= heroBottom - 24);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileNavigate = (sectionId: string) => {
    setFixedTickerVisible(sectionId !== "b-intro");
  };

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
      <MobileNav
        onMenuOpenChange={setMobileMenuOpen}
        onNavigate={handleMobileNavigate}
      />

      <MobileHero />
      <BHero />
      <BTicker />
      <DesktopFixedTicker visible={fixedTickerVisible && !mobileMenuOpen} />
      <MobileTicker
        items={tickerItems}
        visible={fixedTickerVisible && !mobileMenuOpen}
      />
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
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollStopTimer = useRef<number | null>(null);

  useEffect(() => {
    const showAtTopOffset = 8;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;

      if (currentScrollY <= showAtTopOffset || scrollingUp) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      }

      lastScrollY.current = currentScrollY;

      if (scrollStopTimer.current !== null) {
        window.clearTimeout(scrollStopTimer.current);
      }

      scrollStopTimer.current = window.setTimeout(() => {
        setVisible(true);
      }, 500);
    };

    lastScrollY.current = window.scrollY;
    setVisible(true);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollStopTimer.current !== null) {
        window.clearTimeout(scrollStopTimer.current);
      }
    };
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 hidden xl:block pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-16px)",
        transition: "opacity 320ms ease, transform 320ms ease",
      }}
      aria-hidden={!visible}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 pt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.3em]">
        <a
          href="#b-intro"
          className="pointer-events-auto font-medium"
          style={{ color: CREAM, fontFamily: "'Instrument Serif', serif", textTransform: "none", fontSize: "1.15rem", letterSpacing: 0 }}
        >
          Kim Andersson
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
          München · Available
        </div>
      </div>
    </header>
  );
}

/* ------------------------------- Hero ------------------------------------ */
function BHero() {
  const ref = useRef<HTMLElement>(null);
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
      className="relative hidden min-h-[100dvh] items-end overflow-hidden pt-24 pb-20 xl:flex"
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
        src={kimPortrait}
        alt=""
        aria-hidden
        style={{
          y: portraitY,
          scale: portraitScale,
          maskImage: "linear-gradient(to right, transparent 0%, black 8%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%)",
        }}
        className="absolute right-[-6%] top-[6%] hidden md:block w-[60vw] max-w-[820px] min-w-[440px] select-none pointer-events-none z-0"
        // Mix blends the warm illustration tones with the ink background and
        // a low opacity makes it feel like a watermark rather than a sticker.
        // The accent color underlay (below) gives it a hint of champagne wash.
      />
      <div
        aria-hidden
        className="absolute right-[-6%] top-[9%] hidden md:block w-[50vw] max-w-[760px] min-w-[420px] aspect-square pointer-events-none z-0"
        style={{
          background: `radial-gradient(closest-side, rgba(231,203,160,0.20), transparent 72%)`,
          mixBlendMode: "screen",
          filter: "blur(22px)",
        }}
      />
      {/* foreground crisp portrait, smaller, anchored bottom-right for "pop" — clipped to show only head/shoulders */}
      <div
        aria-hidden
        className="absolute right-[2%] md:right-[5.5%] bottom-[-5%] hidden md:block w-[43vw] max-w-[598px] min-w-[300px] pointer-events-none z-[1]"
        style={{
          maxHeight: "62vh",
        }}
      >
        <motion.img
          src={kimPortraitCutout}
          alt="Illustrated portrait of Kim Andersson"
          style={{
            y: portraitY,
          }}
          className="w-full h-auto drop-shadow-[0_30px_80px_rgba(0,0,0,0.55)] select-none"
        />
      </div>

      <motion.div
        style={{ y }}
        className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-12"
      >
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 md:col-span-7">
            <div className="flex items-center gap-3 mb-10 text-[10px] uppercase tracking-[0.4em]" style={{ color: "rgba(244,237,226,0.5)" }}>
              <span className="inline-block w-8 h-px" style={{ background: ACCENT }} />
              Edition B · Vol. I
              <span className="font-mono" style={{ color: ACCENT }}>№ 026</span>
            </div>

            <RevealHeadline />

            <p className="mt-12 max-w-xl text-base md:text-lg leading-relaxed" style={{ color: "rgba(244,237,226,0.7)" }}>
              Performance marketer with an engineering mindset. I design, build 
              and optimize digital growth systems — combining acquisition, 
              retention and monetization into scalable, profitable outcomes.
            </p>

            <div className="mt-12 flex items-center gap-3">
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
                Get in touch
              </a>
            </div>
          </div>

          <div className="hidden md:block col-span-5" />
        </div>

        {/* corner ornaments */}
        <div className="absolute left-6 lg:left-12 bottom-6 hidden md:flex text-[10px] uppercase tracking-[0.4em] items-center gap-3" style={{ color: "rgba(244,237,226,0.35)" }}>
          <span>scroll</span>
          <span className="w-10 h-px" style={{ background: "rgba(244,237,226,0.3)" }} />
        </div>
        <div className="absolute right-6 lg:right-12 bottom-6 hidden md:block text-[10px] uppercase tracking-[0.4em] font-mono" style={{ color: "rgba(244,237,226,0.4)" }}>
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
      className="font-light leading-[0.95] text-[12.5vw] md:text-[8vw] lg:text-[7.5rem] tracking-[-0.03em]"
      style={{ fontFamily: "'Fraunces', serif" }}
    >
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.08em]">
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
  const row = [...tickerItems, ...tickerItems];
  return (
    <div
      id="b-ticker"
      className="hidden xl:block border-y py-5 overflow-hidden"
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

function DesktopFixedTicker({ visible }: { visible: boolean }) {
  const groups = [0, 1, 2, 3];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[58] hidden xl:block border-t py-2.5 overflow-hidden"
          style={{
            borderColor: "rgba(244,237,226,0.1)",
            background: INK,
          }}
        >
          <motion.div
            className="flex whitespace-nowrap will-change-transform"
            animate={{ x: ["0%", "-25%"] }}
            transition={{ duration: 18, ease: "linear", repeat: Infinity }}
          >
            {groups.map((group) => (
              <div key={group} className="flex shrink-0 gap-8 pr-8 md:gap-12 md:pr-12">
                {tickerItems.map((t, i) => (
              <span
                key={`${group}-${t}-${i}`}
                className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] md:tracking-[0.28em] flex items-center gap-8 md:gap-12"
                style={{ color: "rgba(244,237,226,0.58)" }}
              >
                {t}
                <span style={{ color: ACCENT }}>✦</span>
              </span>
                ))}
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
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
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 grid md:grid-cols-12 gap-12 items-center">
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
              src={kimFrontPortrait}
              alt="Illustrated portrait of Kim Andersson"
              className="absolute left-1/2 top-0 h-[140%] w-[140%] -translate-x-1/2 translate-y-[15%] object-contain object-top scale-[1.28]"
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
            <span className="font-mono" style={{ color: ACCENT }}>02</span>
            <span className="w-8 h-px" style={{ background: ACCENT }} />
            On the record
          </div>
          <h2
            className="font-light text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] mb-10"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Half growth operator,{" "}
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
              half builder.
            </span>
          </h2>
          <div className="space-y-6 text-base md:text-lg leading-relaxed max-w-xl" style={{ color: "rgba(244,237,226,0.72)" }}>
            <p>
             I started in code, fell into marketing, and stayed at the intersection.
              Since then, I’ve focused on building and optimizing digital growth systems — 
              where strategy, execution and data meet.
            </p>
            <p>
              My experience spans performance marketing, SEO, CRO, automation, analytics 
              and product thinking. I’m as comfortable defining the approach as I am 
              implementing it — from dashboards and workflows to frontend changes and experimentation.
            </p>
            <p>I care about what happens after launch — building systems that continue to improve, 
              not just campaigns that go live.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-5 max-w-xl">
            {[
              { k: "+180%", v: "Organic traffic" },
              { k: "+34%", v: "Conversion rate" },
              { k: "8+", v: "Years Scaling Growth" },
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
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>03</span>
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
              <p className="whitespace-pre-line text-base leading-relaxed" style={{ color: "rgba(244,237,226,0.7)" }}>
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
  return (
    <section id="b-work" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
              <span className="font-mono" style={{ color: ACCENT }}>04</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
              className="group min-w-0 overflow-hidden rounded-[2px] border"
              style={{
                background:
                  "linear-gradient(180deg, rgba(244,237,226,0.055), rgba(244,237,226,0.025))",
                borderColor: "rgba(244,237,226,0.12)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.22)",
              }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover opacity-[0.88] transition duration-700 ease-out [filter:contrast(0.98)_saturate(0.9)_brightness(0.98)] group-hover:scale-[1.04] group-hover:opacity-[0.93] md:opacity-[0.82] md:[filter:contrast(0.92)_saturate(0.82)_brightness(0.88)] md:group-hover:opacity-[0.90]"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(231,203,160,0.16), rgba(244,237,226,0.03))",
                    }}
                  />
                )}
                <div
                  className="absolute inset-0 [--project-overlay-bottom:0.50] [--project-overlay-mid:0.03] [--project-overlay-top:0.26] md:[--project-overlay-bottom:0.62] md:[--project-overlay-mid:0.06] md:[--project-overlay-top:0.34]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,11,13,var(--project-overlay-top)) 0%, rgba(11,11,13,var(--project-overlay-mid)) 34%, rgba(11,11,13,var(--project-overlay-bottom)) 100%)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "rgba(231,203,160,0.06)",
                    mixBlendMode: "soft-light",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-24 [--project-top-fade-end:0.16] [--project-top-fade-start:0.48] md:[--project-top-fade-end:0.22] md:[--project-top-fade-start:0.62]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,11,13,var(--project-top-fade-start)) 0%, rgba(11,11,13,var(--project-top-fade-end)) 48%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.35em] font-mono"
                  style={{
                    color: "rgba(244,237,226,0.86)",
                    textShadow: "0 1px 14px rgba(0,0,0,0.82)",
                  }}
                >
                  Plate {String(i + 1).padStart(2, "0")}
                </div>
                <div className="absolute right-5 top-5 max-w-[calc(100%-2.5rem)]">
                  <span
                    className="inline-flex items-center rounded-full border px-3 py-1.5 text-right text-[10px] uppercase leading-relaxed tracking-[0.22em] backdrop-blur-md"
                    style={{
                      borderColor: "rgba(231,203,160,0.42)",
                      background: "rgba(11,11,13,0.48)",
                      color: ACCENT,
                    }}
                  >
                    {p.impact}
                  </span>
                </div>
              </div>

              <div className="flex min-h-[24rem] min-w-0 flex-col p-6 md:p-8">
                <div className="mb-6 flex flex-wrap gap-2">
                  {p.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="max-w-full rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.22em]"
                      style={{
                        borderColor: "rgba(244,237,226,0.12)",
                        background: "rgba(11,11,13,0.28)",
                        color: "rgba(244,237,226,0.66)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className="mb-4 break-words text-3xl font-light leading-[1.08] tracking-[-0.01em] transition-colors group-hover:text-[var(--accent)]"
                  style={{ fontFamily: "'Fraunces', serif", color: CREAM, ["--accent" as any]: ACCENT }}
                >
                  {p.title}
                </h3>
                <p className="mb-8 flex-grow break-words text-base leading-relaxed" style={{ color: "rgba(244,237,226,0.68)" }}>
                  {p.summary}
                </p>

                <details className="group/details">
                  <summary
                    className="flex cursor-pointer list-none items-center justify-between gap-4 border-t pt-5 text-left outline-none marker:content-['']"
                    style={{ borderColor: "rgba(244,237,226,0.11)" }}
                  >
                    <span className="text-xs uppercase tracking-[0.28em]" style={{ color: ACCENT }}>
                      <span className="group-open/details:hidden">View details</span>
                      <span className="hidden group-open/details:inline">Hide details</span>
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
                      style={{ borderColor: "rgba(231,203,160,0.38)", color: ACCENT }}
                    >
                      <Plus className="h-3.5 w-3.5 group-open/details:hidden" />
                      <Minus className="hidden h-3.5 w-3.5 group-open/details:block" />
                    </span>
                  </summary>
                  <div
                    className="mt-5 whitespace-pre-line break-words text-sm leading-relaxed"
                    style={{ color: "rgba(244,237,226,0.66)" }}
                  >
                    {p.description}
                  </div>
                  {"liveUrl" in p && p.liveUrl && (
                    <div
                      className="mt-5 border-t pt-5"
                      style={{ borderColor: "rgba(244,237,226,0.11)" }}
                    >
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs tracking-[0.24em] transition-colors hover:text-[var(--accent)]"
                        style={{ color: ACCENT, ["--accent" as any]: CREAM }}
                      >
                        View live version ↗
                      </a>
                    </div>
                  )}
                </details>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

    </section>
  );
}

/* -------------------------------- Method --------------------------------- */
function BMethod() {
  const steps = [
    { k: "I.", t: "Understand", d: "Sit with the problem long enough to understand what actually blocks progress. Find the constraint others have worked around — that’s where the real opportunity is." },
    { k: "II.", t: "Simplify", d: "Reduce the system to what actually creates value. Remove steps, decisions and complexity that don’t move the outcome forward." },
    { k: "III.", t: "Build", d: "Build systems that scale — not one-off solutions. Composable, observable, and designed to keep working after they’re shipped." },
    { k: "IV.", t: "Measure", d:"Define success before launch. Measure what matters, read the results honestly, and iterate based on outcomes — not assumptions." },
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
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 relative">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>05</span>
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
    <section id="b-contact" className="relative py-32 md:py-44 overflow-hidden overflow-x-clip">
      <div className="mx-auto max-w-7xl px-7 md:px-8 lg:px-12">
        <div className="text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3" style={{ color: "rgba(244,237,226,0.5)" }}>
          <span className="font-mono" style={{ color: ACCENT }}>06</span>
          <span className="w-8 h-px" style={{ background: ACCENT }} />
          Contact
        </div>

        <h2
          className="font-light text-5xl md:text-8xl leading-[0.95] tracking-[-0.03em] mb-16 max-w-full md:max-w-5xl break-words [overflow-wrap:anywhere] md:[overflow-wrap:normal]"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Have a number you'd{" "}
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: ACCENT }}>
            like to move?
          </span>
        </h2>

        <div className="grid max-w-full min-w-0 md:grid-cols-12 gap-10 items-start overflow-x-clip md:overflow-x-visible">
          <div className="min-w-0 max-w-full md:col-span-7 space-y-3">
            <a
              href="mailto:hello@kimandersson.dev"
              className="group flex w-full min-w-0 max-w-full items-center justify-between gap-4 md:gap-6 overflow-hidden md:overflow-visible py-6 border-t"
              style={{ borderColor: "rgba(244,237,226,0.12)" }}
            >
              <div className="min-w-0 max-w-full flex-1">
                <div className="text-[10px] uppercase tracking-[0.3em] mb-2" style={{ color: "rgba(244,237,226,0.5)" }}>
                  Email
                </div>
                <div
                  className="break-words [overflow-wrap:anywhere] md:[overflow-wrap:break-word] text-2xl md:text-3xl font-light transition-colors"
                  style={{ fontFamily: "'Fraunces', serif", color: CREAM }}
                >
                  kiminmunchen@gmail.com
                </div>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: ACCENT }} />
            </a>
            <a
              href="https://www.linkedin.com/in/kimandersson-marketing/"
              target="_blank"
              rel="noreferrer"
              className="group flex w-full min-w-0 max-w-full items-center justify-between gap-4 md:gap-6 overflow-hidden md:overflow-visible py-6 border-t border-b"
              style={{ borderColor: "rgba(244,237,226,0.12)" }}
            >
              <div className="min-w-0 max-w-full flex-1">
                <div className="text-[10px] uppercase tracking-[0.3em] mb-2" style={{ color: "rgba(244,237,226,0.5)" }}>
                  LinkedIn
                </div>
                <div
                  className="break-words [overflow-wrap:anywhere] md:[overflow-wrap:break-word] text-2xl md:text-3xl font-light"
                  style={{ fontFamily: "'Fraunces', serif", color: CREAM }}
                >
                  Go to my Profile
                </div>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: ACCENT }} />
            </a>

            <p className="pt-6 max-w-full md:max-w-md leading-relaxed [overflow-wrap:anywhere] md:[overflow-wrap:normal]" style={{ color: "rgba(244,237,226,0.65)" }}>
              For teams looking to build and scale growth systems — happy to share 
              more, walk through case studies, or discuss how I can contribute.
            </p> <p className="pt-6 max-w-full md:max-w-md leading-relaxed [overflow-wrap:anywhere] md:[overflow-wrap:normal]" style={{ color: "rgba(244,237,226,0.65)" }}>
              Based in Munich. Available for roles.
            </p>
          </div>

          <div className="relative min-w-0 max-w-full md:col-span-5">
            <div
              className="relative aspect-square w-full rounded-full overflow-hidden mx-auto max-w-[420px]"
              style={{
                background: `radial-gradient(closest-side, rgba(231,203,160,0.18), transparent 75%)`,
              }}
            >
              <img
                src={contactPortrait}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-cover object-top scale-105 translate-y-[3%]"
                style={{
                  filter: "brightness(0.98) contrast(0.88) saturate(0.82)",
                  opacity: 0.78,
                }}
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `radial-gradient(closest-side, rgba(11,11,13,0.03) 50%, rgba(11,11,13,0.34) 70%, ${INK} 88%), linear-gradient(180deg, rgba(231,203,160,0.08), rgba(11,11,13,0.18))`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
