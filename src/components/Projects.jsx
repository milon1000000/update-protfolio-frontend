import React from "react";
import { projects } from "../assets/assets.jsx";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";

function Projects() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.1 }}
      id="projects"
      className="relative py-24 bg-[#fafafa] dark:bg-[#141414] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[500px] h-[420px] rounded-full blur-[130px] opacity-15 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 106, 23, 0.5), transparent 70%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-orange-500/10 dark:bg-white/[0.05] border border-orange-500/20 dark:border-white/10 rounded-full mb-3">
            Featured Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-neutral-950 dark:text-white">
            Featured <span className="text-[#e86a17]">Projects</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-base leading-relaxed">
            A showcase of full-stack web applications featuring modern UI/UX, real-time functionality, and scalable backend architectures.
          </p>
        </div>

        {/* 2-Column Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug || index}
              index={index}
              {...project}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Projects;
