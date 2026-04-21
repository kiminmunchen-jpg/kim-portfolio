import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { projects } from "@/data/projects";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Work</h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
            A selection of projects where engineering met revenue. I build systems that look beautiful and drive measurable business impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <Card className="bg-card border-border overflow-hidden h-full flex flex-col hover:border-primary/50 transition-colors duration-500">
        <div className="relative h-64 overflow-hidden bg-secondary/50">
          {project.image ? (
             <img 
               src={project.image} 
               alt={project.title}
               className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
             />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
          
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm border-primary/30 text-primary font-mono">
              {project.impact}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-8 flex flex-col flex-grow">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag: string) => (
              <span key={tag} className="text-xs font-mono text-muted-foreground bg-secondary/50 px-2 py-1 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
          <p className="text-muted-foreground mb-8 flex-grow">{project.summary}</p>
          
          <details className="group/details">
            <summary className="text-sm font-medium cursor-pointer text-foreground flex items-center gap-2 hover:text-primary transition-colors outline-none marker:content-['']">
              <span className="group-open/details:hidden flex items-center gap-2">View details <ArrowRight className="w-4 h-4" /></span>
              <span className="hidden group-open/details:flex items-center gap-2">Hide details</span>
            </summary>
            <div className="pt-4 mt-4 border-t border-border/50 text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </div>
          </details>
        </CardContent>
      </Card>
    </motion.div>
  );
}
