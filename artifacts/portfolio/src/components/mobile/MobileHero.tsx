import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import kimPortrait from "../../assets/kim-portrait.png";

const ACCENT = "#e7cba0";
const INK = "#0b0b0d";
const CREAM = "#f4ede2";

export default function MobileHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const mxs = useSpring(mx, { stiffness: 60, damping: 20 });
  const mys = useSpring(my, { stiffness: 60, damping: 20 });

  return (
    <section
      id="b-intro"
      ref={ref}
      className="relative flex min-h-[100dvh] items-end overflow-hidden pt-24 pb-8 xl:hidden"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: useTransform([mxs, mys], ([x, y]: any) =>
            `radial-gradient(600px circle at ${x}% ${y}%, rgba(231,203,160,0.10), transparent 60%)`),
        }}
      />

      <motion.img
        src={kimPortrait}
        alt=""
        aria-hidden
        style={{
          y: portraitY,
          scale: portraitScale,
          maskImage:
            "linear-gradient(to bottom, black 0%, black 54%, rgba(0,0,0,0.68) 72%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 54%, rgba(0,0,0,0.68) 72%, transparent 100%)",
        }}
        className="absolute left-[-24%] top-[-8vh] block h-[82vh] w-[148vw] max-w-none object-cover object-top opacity-60 brightness-[0.56] contrast-[0.9] saturate-[0.76] select-none pointer-events-none z-0"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 52% 31% at 46% 24%, rgba(244,237,226,0.23) 0%, rgba(231,203,160,0.12) 35%, transparent 75%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,11,13,0.58) 0%, rgba(11,11,13,0.24) 48%, rgba(11,11,13,0.56) 100%), linear-gradient(180deg, rgba(11,11,13,0.08) 0%, rgba(11,11,13,0.18) 26%, rgba(11,11,13,0.58) 52%, rgba(11,11,13,0.9) 78%, #0b0b0d 100%)",
        }}
      />

      <motion.div
        style={{ y }}
        className="relative z-10 mx-auto mt-16 max-w-7xl w-full px-6"
      >
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 min-w-0 max-w-[calc(100vw-3rem)]">
            <div className="flex items-center gap-3 mb-10 text-[10px] uppercase tracking-[0.4em]" style={{ color: "rgba(244,237,226,0.5)" }}>
              <span className="inline-block w-8 h-px" style={{ background: ACCENT }} />
              Edition B · Vol. I
              <span className="font-mono" style={{ color: ACCENT }}>№ 026</span>
            </div>

            <MobileHeadline />

            <p className="mt-12 max-w-[20.5rem] text-base leading-relaxed" style={{ color: "rgba(244,237,226,0.7)" }}>
              A performance marketer with the mind of an engineer. I design,
              measure and ship the kind of digital systems that quietly compound
              — the ones a business actually feels six months later.
            </p>

            <div className="mt-6 flex w-full max-w-[20.5rem] flex-col items-stretch gap-3">
              <a
                href="#b-work"
                className="group inline-flex w-full items-center justify-between gap-2 rounded-full px-5 py-3 text-xs uppercase tracking-[0.25em] transition-colors"
                style={{ background: CREAM, color: INK }}
              >
                Selected work
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#b-contact"
                className="inline-flex w-full items-center justify-between gap-2 rounded-full border bg-[var(--commission-bg)] px-5 py-3 text-xs uppercase tracking-[0.25em] transition-colors [--commission-border:rgba(231,203,160,0.34)]"
                style={{
                  borderColor: "var(--commission-border)",
                  color: CREAM,
                  ["--commission-bg" as any]: "rgba(231,203,160,0.08)",
                } as React.CSSProperties}
              >
                Commission
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function MobileHeadline() {
  const lines = [
    ["Marketing", "that"],
    ["actually", { italic: "ships." }],
  ];

  return (
    <h1
      className="font-light leading-[0.95] text-[12.5vw] tracking-[-0.03em]"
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
