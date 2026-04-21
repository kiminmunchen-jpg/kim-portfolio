import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Skills } from "./Skills";
import { Projects } from "./Projects";
import { Contact } from "./Contact";

export function VersionA() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <section
          id="about"
          className="py-32 container mx-auto px-6 lg:px-12 max-w-6xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Not your average marketer. Not your average developer.
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Most marketers don't know how the browser renders the DOM. Most
                developers don't know how to optimize a customer acquisition
                cost (CAC) model. I do both.
              </p>
              <p>
                With a Bachelor's in Computer Science and years spent deep in
                the trenches of performance marketing, I understand the entire
                stack of a digital business. From writing the SQL queries that
                define our metrics, to architecting the programmatic SEO
                infrastructure, to building the pixel-perfect React components
                the user interacts with.
              </p>
              <p>
                I don't just talk about "growth hacks" — I write the code that
                implements them, measure the statistical significance, and
                scale the winners.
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
  );
}
