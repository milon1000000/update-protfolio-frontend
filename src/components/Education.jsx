import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCheckCircle, FaCertificate } from "react-icons/fa";
import { educationList, certificationsList } from "../assets/assets";

function Education() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.15 }}
      id="education"
      className="relative py-24 bg-[#f4f4f5] dark:bg-[#181818] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      <div className="relative z-10 container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-orange-500/10 dark:bg-white/[0.05] border border-orange-500/20 dark:border-white/10 rounded-full mb-3">
            Academic & Training
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-950 dark:text-white">
            Education & <span className="text-[#e86a17]">Certifications</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            My formal academic qualification in Computer Science and professional web development training.
          </p>
        </div>

        <div className="space-y-6">
          {educationList.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm hover:border-[#e86a17]/50 hover:shadow-lg dark:hover:bg-[#242424] dark:hover:shadow-[0_0_30px_rgba(232,106,23,0.12)] transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17] shrink-0">
                    <FaGraduationCap className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-950 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-[#e86a17] font-semibold text-sm mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-1">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-[#e86a17]/10 text-[#c24e12] dark:text-orange-300 border border-[#e86a17]/25">
                    {edu.duration}
                  </span>
                  {edu.status && (
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                      {edu.status}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed mb-4">
                {edu.description}
              </p>

              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="space-y-1.5">
                  {edu.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      <FaCheckCircle className="text-[#e86a17] mt-1 shrink-0 text-xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}

          {certificationsList.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm hover:border-[#e86a17]/50 hover:shadow-lg dark:hover:bg-[#242424] dark:hover:shadow-[0_0_30px_rgba(232,106,23,0.12)] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 shrink-0">
                  <FaCertificate className="text-xl" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 mb-1.5">
                    Certification & Training
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-[#e86a17] font-semibold text-sm mt-0.5">
                    {cert.issuer}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mt-2">
                    {cert.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Education;
