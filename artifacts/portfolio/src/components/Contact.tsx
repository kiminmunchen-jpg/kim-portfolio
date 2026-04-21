import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Let's build something.</h2>
          <p className="text-xl text-muted-foreground mb-12">
            Whether you need to scale your performance marketing, optimize your conversion funnels, or engineer a completely new front-end experience — I can help.
          </p>

          <div className="grid sm:grid-cols-2 gap-8 mb-16">
            <a 
              href="mailto:hello@kimandersson.dev"
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors flex flex-col items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Email</div>
                <div className="font-medium">hello@kimandersson.dev</div>
              </div>
            </a>

            <a 
              href="https://linkedin.com/in/kimandersson"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors flex flex-col items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">LinkedIn</div>
                <div className="font-medium">linkedin.com/in/kimandersson</div>
              </div>
            </a>
          </div>

          <div className="p-8 rounded-xl bg-card border border-border">
            <h3 className="text-xl font-bold mb-2">Are you a recruiter?</h3>
            <p className="text-muted-foreground mb-6">
              I'm currently exploring senior roles that blend technical execution with strategic marketing. If you have an opportunity that fits, let's talk.
            </p>
            <a 
              href="mailto:hello@kimandersson.dev?subject=Opportunity for Kim"
              className="inline-flex items-center justify-center h-10 px-6 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm"
            >
              Send an email
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
