import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const ACCENT = "#e7cba0";
const INK = "#0b0b0d";

type MobileTickerProps = {
  items: string[];
  visible: boolean;
};

export default function MobileTicker({ items, visible }: MobileTickerProps) {
  const repeatedItems = Array.from({ length: 4 }, () => items).flat();
  const track = [...repeatedItems, ...repeatedItems];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[58] border-t py-3 overflow-hidden xl:hidden"
          style={{
            borderColor: "rgba(244,237,226,0.1)",
            background: INK,
          }}
        >
          <motion.div
            className="flex w-max whitespace-nowrap will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 185, ease: "linear", repeat: Infinity }}
          >
            {track.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="text-[10px] uppercase tracking-[0.24em] flex shrink-0 items-center gap-8 pr-8"
                style={{ color: "rgba(244,237,226,0.58)" }}
              >
                {t}
                <span style={{ color: ACCENT }}>✦</span>
              </span>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
