import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiFileText, FiArrowRight } from "react-icons/fi";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { profileInfo } from "../assets/assets";
import ResumeModal from "./ResumeModal";

function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        viewport={{ once: true, amount: 0.2 }}
        id="home"
        className="min-h-screen flex items-center pt-28 pb-16 bg-gradient-to-b from-white via-blue-50/40 to-white text-gray-900"
      >
        <div className="container mx-auto px-6 max-w-6xl flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Left Side */}
          <div className="md:w-3/5 text-center md:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-5">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              Available for Opportunities
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-gray-900 leading-tight">
              Hi, I am{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {profileInfo.shortName}
              </span>
            </h1>

            <div className="flex justify-center md:justify-start mb-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold typewriter text-gray-800">
                {profileInfo.designation}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
              {profileInfo.tagline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-600/35 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                <FiFileText className="text-lg" />
                <span>Resume</span>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-[1.02]"
              >
                <span>View Work</span>
                <FiArrowRight />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-gray-800 font-semibold rounded-xl transition-all duration-300"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center md:justify-start gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mr-1">
                Connect:
              </span>
              <a
                href={profileInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href={profileInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaLinkedin className="text-xl" />
              </a>
              <a
                href={profileInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-blue-600 hover:border-blue-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaFacebook className="text-xl" />
              </a>
            </div>
          </div>

          {/* Right Side Photo */}
          <div className="md:w-2/5 flex justify-center">
            <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden flex items-center justify-center ring-8 ring-blue-100/80 shadow-2xl bg-white">
              <img
                src="/profile.jpeg"
                alt={profileInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default Hero;
