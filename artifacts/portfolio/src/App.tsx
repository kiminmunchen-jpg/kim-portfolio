import React, { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add dark class to body
    document.documentElement.classList.add("dark");
    
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
          >
            <div className="w-12 h-12 border-t-2 border-primary rounded-full animate-spin"></div>
            <div className="mt-4 font-mono text-xs text-muted-foreground uppercase tracking-widest">Initializing</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="noise-overlay" />
      
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
        <Navbar />
        <main>
          <Hero />
          <section id="about" className="py-32 container mx-auto px-6 lg:px-12 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Not your average marketer. Not your average developer.</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Most marketers don't know how the browser renders the DOM. Most developers don't know how to optimize a customer acquisition cost (CAC) model. I do both.
                </p>
                <p>
                  With a Bachelor's in Computer Science and years spent deep in the trenches of performance marketing, I understand the entire stack of a digital business. From writing the SQL queries that define our metrics, to architecting the programmatic SEO infrastructure, to building the pixel-perfect React components the user interacts with.
                </p>
                <p>
                  I don't just talk about "growth hacks" — I write the code that implements them, measure the statistical significance, and scale the winners.
                </p>
              </div>
            </motion.div>
          </section>
          
          <Skills />
          <Projects />
          <Contact />
        </main>

        <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
          <p>© {new Date().getFullYear()} Kim Andersson. Crafted with precision.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
