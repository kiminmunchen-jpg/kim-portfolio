import React from "react";
import { motion } from "framer-motion";

type Version = "A" | "B";

interface Props {
  version: Version;
  onChange: (v: Version) => void;
}

/**
 * Floating A / B switcher.
 * A = original (engineered, confident)
 * B = luxe (editorial, illustrated portrait)
 */
export function VersionToggle({ version, onChange }: Props) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60]">
      <div
        className="relative flex items-center gap-1 p-1 rounded-full backdrop-blur-xl"
        style={{
          background: "rgba(15, 15, 17, 0.65)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {(["A", "B"] as Version[]).map((v) => {
          const active = version === v;
          return (
            <button
              key={v}
              onClick={() => onChange(v)}
              className="relative h-8 w-10 rounded-full text-xs font-medium tracking-wider z-10"
              aria-pressed={active}
              aria-label={`Show version ${v}`}
            >
              {active && (
                <motion.span
                  layoutId="version-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: v === "A"
                      ? "linear-gradient(135deg, #38bdf8, #0ea5e9)"
                      : "linear-gradient(135deg, #f0d9a8, #c9a86a)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span
                className={`relative ${
                  active
                    ? v === "A"
                      ? "text-slate-950"
                      : "text-stone-950"
                    : "text-white/55"
                }`}
              >
                {v}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-2 text-center text-[10px] uppercase tracking-[0.25em] text-white/35 font-mono">
        {version === "A" ? "Engineered" : "Editorial"}
      </div>
    </div>
  );
}
