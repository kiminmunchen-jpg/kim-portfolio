import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VersionA } from "./components/VersionA";
import { VersionB } from "./components/VersionB";
import { VersionToggle } from "./components/VersionToggle";

type Version = "A" | "B";
const STORAGE_KEY = "portfolio.version";

function App() {
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState<Version>(() => {
    if (typeof window === "undefined") return "A";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "B" ? "B" : "A";
  });

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, version);
    // Scroll to top on version change for a clean transition
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [version]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
          >
            <div className="w-12 h-12 border-t-2 border-primary rounded-full animate-spin" />
            <div className="mt-4 font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Initializing
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="noise-overlay" />

      <VersionToggle version={version} onChange={setVersion} />

      <AnimatePresence mode="wait">
        <motion.div
          key={version}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {version === "A" ? <VersionA /> : <VersionB />}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
