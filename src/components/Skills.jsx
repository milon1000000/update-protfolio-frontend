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
      className="py-24 bg-white text-gray-900"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/80 rounded-full mb-3">
            Technical Proficiency
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            My <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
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
                className="bg-slate-50/80 border border-gray-200/90 rounded-2xl p-6 sm:p-7 hover:shadow-xl hover:border-blue-300 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-100/80 text-blue-600">
                      <category.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-gray-200 text-gray-600">
                    {uniqueTags.length} skills
                  </span>
                </div>

                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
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
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-blue-600 transition"
                          >
                            {tech.icon && (
                              <tech.icon className="text-base text-blue-600 shrink-0" />
                            )}
                            <span>{tech.name}</span>
                          </a>
                          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                            {level}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-200/90 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${level}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500"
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
