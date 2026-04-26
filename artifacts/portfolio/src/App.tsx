import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VersionB } from "./components/VersionB";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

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

      <AnimatePresence mode="wait">
        <motion.div
          key="version-b"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <VersionB />
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
