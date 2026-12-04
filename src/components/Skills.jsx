import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";

function Skills() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.15 }}
      id="skills"
      className="relative py-24 bg-[#fafafa] dark:bg-[#141414] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[520px] h-[360px] rounded-full blur-[130px] opacity-15 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 106, 23, 0.45), transparent 70%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-orange-500/10 dark:bg-white/[0.05] border border-orange-500/20 dark:border-white/10 rounded-full mb-3">
            Technical Proficiency
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-950 dark:text-white">
            My <span className="text-[#e86a17]">Skills</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Categorized technologies and proficiency levels across frontend, backend, databases, and deployment tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, index) => {
            const uniqueTags = Array.from(
              new Map(category.tags.map((t) => [t.name, t])).values()
            );

            return (
              <motion.div
                key={category.title || index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-7 hover:border-[#e86a17]/50 hover:shadow-xl dark:hover:bg-[#242424] dark:hover:shadow-[0_0_35px_rgba(232,106,23,0.12)] transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17]">
                      <category.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-950 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300">
                    {uniqueTags.length} skills
                  </span>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-sm leading-relaxed">
                  {category.description}
                </p>

                {/* Graphical Skill Bars */}
                <div className="space-y-4">
                  {uniqueTags.map((tech) => {
                    const level = tech.level ?? 85;
                    return (
                      <div key={tech.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <a
                            href={tech.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-[#e86a17] dark:hover:text-orange-300 transition"
                          >
                            {tech.icon && (
                              <tech.icon className="text-base text-[#e86a17] shrink-0" />
                            )}
                            <span>{tech.name}</span>
                          </a>
                          <span className="text-xs font-bold text-[#c24e12] dark:text-orange-300 bg-[#e86a17]/10 px-2 py-0.5 rounded-md border border-[#e86a17]/25">
                            {level}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-neutral-200 dark:bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${level}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="h-full rounded-full bg-gradient-to-r from-[#d15a0e] via-[#e86a17] to-amber-400 shadow-[0_0_12px_rgba(232,106,23,0.35)]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

export default Skills;
