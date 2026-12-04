import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiFileText, FiArrowRight } from "react-icons/fi";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { profileInfo } from "../assets/assets";
import ResumeModal from "./ResumeModal";
import AuroraBackground from "./AuroraBackground";

function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-16 bg-[#fafafa] dark:bg-[#141414] text-neutral-900 dark:text-neutral-100 overflow-hidden transition-colors duration-300"
      >
        <AuroraBackground intensity="hero" />

        <div className="relative z-10 container mx-auto px-6 max-w-6xl flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Left Side */}
          <div className="md:w-3/5 text-center md:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 dark:bg-white/[0.06] border border-orange-500/20 dark:border-white/10 backdrop-blur-md text-[#c24e12] dark:text-orange-300 text-xs font-semibold uppercase tracking-wider mb-5">
              <span className="w-2 h-2 rounded-full bg-[#e86a17] animate-pulse shadow-[0_0_8px_#e86a17]"></span>
              Available for Opportunities
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-neutral-950 dark:text-white leading-tight">
              Hi, I am{" "}
              <span className="text-[#e86a17]">
                {profileInfo.shortName}
              </span>
            </h1>

            <div className="flex justify-center md:justify-start mb-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold typewriter text-neutral-800 dark:text-neutral-200">
                {profileInfo.designation}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300/90 mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
              {profileInfo.tagline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141414] hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#141414] font-semibold rounded-xl shadow-lg dark:shadow-[0_0_25px_rgba(255,255,255,0.14)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
              >
                <FiFileText className="text-lg" />
                <span>Resume</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-50 dark:bg-[#1e1e1e]/90 dark:hover:bg-[#282828] border border-neutral-300 dark:border-white/10 hover:border-[#e86a17]/60 backdrop-blur-md text-neutral-900 dark:text-white font-semibold rounded-xl transition-all duration-300 hover:scale-[1.03]"
              >
                <span>View Work</span>
                <FiArrowRight />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-transparent hover:bg-neutral-200/60 dark:hover:bg-white/[0.06] border border-neutral-300 dark:border-white/10 text-neutral-700 hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white font-semibold rounded-xl transition-all duration-300"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center md:justify-start gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mr-1">
                Connect:
              </span>
              <a
                href={profileInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1f1f1f] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/60 dark:hover:bg-[#252525] hover:shadow-[0_0_16px_rgba(232,106,23,0.2)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href={profileInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1f1f1f] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/60 dark:hover:bg-[#252525] hover:shadow-[0_0_16px_rgba(232,106,23,0.2)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaLinkedin className="text-xl" />
              </a>
              <a
                href={profileInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1f1f1f] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:text-[#e86a17] dark:hover:text-white hover:border-[#e86a17]/60 dark:hover:bg-[#252525] hover:shadow-[0_0_16px_rgba(232,106,23,0.2)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaFacebook className="text-xl" />
              </a>
            </div>
          </div>

          {/* Right Side Photo */}
          <div className="md:w-2/5 flex justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#e86a17]/35 via-amber-500/15 to-transparent blur-xl opacity-85" />
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden flex items-center justify-center ring-2 ring-neutral-300 dark:ring-white/15 shadow-2xl dark:shadow-[0_0_60px_rgba(232,106,23,0.22)] bg-white dark:bg-[#1a1a1a]">
                <img
                  src="/profile.jpeg"
                  alt={profileInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default Hero;
