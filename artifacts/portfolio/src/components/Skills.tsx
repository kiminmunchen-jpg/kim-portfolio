import React from "react";
import { motion } from "framer-motion";
import { skills, methodology } from "@/data/skills";

export function Skills() {
  return (
    <section id="expertise" className="py-32 bg-secondary/20 border-y border-border">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Skills Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12">The Toolkit</h2>
            <div className="space-y-12">
              {skills.map((skillGroup, idx) => (
                <div key={skillGroup.category}>
                  <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4 border-b border-border/50 pb-2">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map(item => (
                      <span 
                        key={item} 
                        className="text-foreground/80 hover:text-primary transition-colors cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Methodology Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12">How I Work</h2>
            <div className="space-y-10">
              {methodology.map((step, idx) => (
                <div key={step.step} className="relative pl-12">
                  <span className="absolute left-0 top-1 text-xs font-mono text-primary font-bold">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
