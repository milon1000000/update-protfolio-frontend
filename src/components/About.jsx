import React from "react";
import { motion } from "framer-motion";
import { aboutDetails, aboutInfo, profileInfo } from "../assets/assets";

function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.1 }}
      id="about"
      className="relative py-24 bg-[#f4f4f5] dark:bg-[#181818] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.06] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full blur-[120px] opacity-15 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 106, 23, 0.55), transparent 70%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-orange-500/10 dark:bg-white/[0.05] border border-orange-500/20 dark:border-white/10 rounded-full mb-3">
            Who I Am
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-950 dark:text-white mb-3">
            About <span className="text-[#e86a17]">Me</span>
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            My programming journey, the work I love doing, and who I am outside of code.
          </p>
        </div>

        {/* Image + Story */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          {/* Profile Image */}
          <div className="lg:w-5/12 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#e86a17]/20 via-amber-500/10 to-transparent blur-2xl" />
              <img
                src="/profile2.jpeg"
                alt={profileInfo.name}
                className="relative w-full max-w-sm h-auto object-cover rounded-2xl shadow-xl dark:shadow-2xl border border-neutral-200 dark:border-white/15"
              />
            </motion.div>
          </div>

          {/* Journey, Work Style & Hobbies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:w-7/12 w-full"
          >
            <div className="rounded-2xl p-7 sm:p-8 bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] shadow-lg dark:shadow-2xl space-y-6 transition-colors duration-300">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white mb-2">
                  My Programming Journey
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm sm:text-base">
                  {aboutDetails.journey}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-neutral-950 dark:text-white mb-2">
                  The Work I Enjoy
                </h4>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm sm:text-base">
                  {aboutDetails.workStyle}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-neutral-950 dark:text-white mb-2">
                  Beyond Coding & Hobbies
                </h4>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-sm sm:text-base mb-4">
                  {aboutDetails.personality}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {aboutDetails.hobbies.map((hobby) => {
                    const HobbyIcon = hobby.icon;
                    return (
                      <span
                        key={hobby.label}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#e86a17]/10 border border-[#e86a17]/25 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-medium"
                      >
                        <HobbyIcon className="text-[#e86a17] shrink-0" />
                        <span>{hobby.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Focus Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aboutInfo.map((data, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e86a17]/50 hover:shadow-md dark:hover:bg-[#242424] dark:hover:shadow-[0_0_30px_rgba(232,106,23,0.12)] flex flex-col items-start gap-3"
            >
              <div className="flex gap-3 items-center">
                <div className="p-2.5 rounded-xl bg-[#e86a17]/15 border border-[#e86a17]/25 text-[#e86a17] text-xl">
                  <data.icon />
                </div>
                <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                  {data.title}
                </h3>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {data.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default About;
