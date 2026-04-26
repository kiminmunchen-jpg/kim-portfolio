import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ACCENT = "#e7cba0";
const INK = "#0b0b0d";
const CREAM = "#f4ede2";

const links = [
  { id: "b-intro", label: "Index" },
  { id: "b-portrait", label: "Portrait" },
  { id: "b-craft", label: "Craft" },
  { id: "b-work", label: "Work" },
  { id: "b-method", label: "Method" },
  { id: "b-contact", label: "Contact" },
];

type MobileNavProps = {
  onMenuOpenChange?: (open: boolean) => void;
  onNavigate?: (sectionId: string) => void;
};

export default function MobileNav({ onMenuOpenChange, onNavigate }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollStopTimer = useRef<number | null>(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    onMenuOpenChange?.(open);
  }, [onMenuOpenChange, open]);

  useEffect(() => {
    const showAtTopOffset = 8;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;

      if (currentScrollY <= showAtTopOffset || scrollingUp) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && !open) {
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
  }, [open]);

  const navVisible = visible || open;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -16 }}
            animate={{ y: 0 }}
            exit={{ y: -16 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 md:hidden pointer-events-auto"
            style={{ zIndex: 80, backgroundColor: INK, color: CREAM }}
          >
            <div className="flex h-full flex-col px-6 py-6">
              <nav className="mt-20 border-t" style={{ borderColor: "rgba(244,237,226,0.12)" }}>
                {links.map((link, index) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => {
                      onNavigate?.(link.id);
                      closeMenu();
                    }}
                    className="flex items-baseline gap-5 border-b py-6"
                    style={{ borderColor: "rgba(244,237,226,0.12)", color: CREAM }}
                  >
                    <span className="font-mono text-xs" style={{ color: ACCENT }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="text-4xl font-light leading-none"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {link.label}
                    </span>
                  </a>
                ))}
              </nav>

              <div
                className="mt-auto border-t pt-6 text-[10px] uppercase tracking-[0.35em]"
                style={{ borderColor: "rgba(244,237,226,0.12)", color: "rgba(244,237,226,0.42)" }}
              >
                Edition B
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className="fixed top-0 inset-x-0 md:hidden pointer-events-none"
        style={{
          zIndex: 90,
          opacity: navVisible ? 1 : 0,
          transform: navVisible ? "translateY(0)" : "translateY(-14px)",
          transition: "opacity 300ms ease, transform 300ms ease",
        }}
      >
        <div className="flex items-center justify-between px-6 pt-6 text-[11px] uppercase tracking-[0.3em]">
          <a
            href="#b-intro"
            onClick={() => onNavigate?.("b-intro")}
            className="pointer-events-auto font-medium"
            style={{
              color: CREAM,
              fontFamily: "'Instrument Serif', serif",
              textTransform: "none",
              fontSize: "1.15rem",
              letterSpacing: 0,
            }}
          >
            K<span style={{ color: ACCENT }}>&middot;</span>A
          </a>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="pointer-events-auto"
            style={{ color: "rgba(244,237,226,0.55)" }}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
    </>
  );
}
