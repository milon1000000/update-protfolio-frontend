import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiExternalLink,
  FiAlertTriangle,
  FiTrendingUp,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { projects } from "../assets/assets";
import Footer from "../components/Footer";
import ProjectImageCarousel from "../components/ProjectImageCarousel";
import AuroraBackground from "../components/AuroraBackground";

function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!project) {
    return (
      <div className="relative min-h-screen flex flex-col justify-between bg-[#fafafa] dark:bg-[#141414] text-neutral-900 dark:text-neutral-100 pt-28 overflow-hidden">
        <AuroraBackground intensity="subtle" />
        <div className="relative z-10 container mx-auto px-6 max-w-3xl py-20 text-center">
          <h1 className="text-3xl font-bold text-neutral-950 dark:text-white mb-3">
            Project Not Found
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            The project you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#141414] hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#141414] font-semibold rounded-xl transition"
          >
            <FiArrowLeft />
            <span>Back to Home</span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#fafafa] dark:bg-[#141414] text-neutral-900 dark:text-neutral-100 pt-24 overflow-hidden transition-colors duration-300">
      <AuroraBackground intensity="subtle" />

      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 container mx-auto px-6 max-w-5xl py-10 sm:py-14"
      >
        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => {
            navigate("/");
            setTimeout(() => {
              const el = document.getElementById("projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 120);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white bg-white dark:bg-[#1f1f1f] border border-neutral-200 dark:border-white/10 hover:border-[#e86a17]/50 px-4 py-2 rounded-xl shadow-2xs mb-8 transition cursor-pointer"
        >
          <FiArrowLeft />
          <span>Back to Projects</span>
        </button>

        {/* Project Hero Card */}
        <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl overflow-hidden shadow-xl dark:shadow-2xl mb-8">
          <div className="flex items-center gap-1.5 px-4 py-3 bg-neutral-100 dark:bg-[#222222] border-b border-neutral-200 dark:border-white/[0.08]">
            <span className="w-3 h-3 rounded-full bg-red-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400/80"></span>
            <span className="ml-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono truncate">
              {project.demo}
            </span>
          </div>

          <ProjectImageCarousel
            images={project.images}
            fallbackImage={project.image}
            title={project.title}
            showThumbnails
          />

          <div className="p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#c24e12] dark:text-orange-300 bg-[#e86a17]/10 border border-[#e86a17]/25 rounded-full mb-2">
                  Project Case Study
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white">
                  {project.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#141414] hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#141414] font-semibold text-sm rounded-xl shadow-md dark:shadow-[0_0_20px_rgba(255,255,255,0.12)] transition"
                >
                  <FiExternalLink />
                  <span>Live Project</span>
                </a>

                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-neutral-100 hover:bg-neutral-200 dark:bg-[#292929] dark:hover:bg-[#303030] text-neutral-900 dark:text-white font-semibold text-sm rounded-xl border border-neutral-200 dark:border-white/10 hover:border-[#e86a17]/50 transition"
                >
                  <FaGithub className="text-base" />
                  <span>Client Repository</span>
                </a>
              </div>
            </div>

            {/* Brief Description */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-neutral-950 dark:text-white mb-2">
                Project Overview
              </h2>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            {/* Main Technology Stack */}
            <div>
              <h2 className="text-lg font-bold text-neutral-950 dark:text-white mb-3">
                Main Technology Stack Used
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {project.tech.map((item, idx) => {
                  const Icon = item.icon || (project.icons && project.icons[idx]);
                  return (
                    <a
                      key={item.name}
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200/70 dark:bg-white/[0.05] dark:hover:bg-white/[0.09] text-neutral-800 dark:text-neutral-200 hover:text-[#e86a17] dark:hover:text-orange-300 rounded-xl text-sm font-medium border border-neutral-200 dark:border-white/[0.08] hover:border-[#e86a17]/45 transition"
                    >
                      {Icon && <Icon className="text-[#e86a17] text-base shrink-0" />}
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges & Future Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Challenges Faced */}
          <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm dark:shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/25">
                <FiAlertTriangle className="text-xl" />
              </div>
              <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
                Challenges Faced
              </h2>
            </div>
            <ul className="space-y-3">
              {project.challenges.map((challenge, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400 shrink-0"></span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Potential Improvements & Future Plans */}
          <div className="bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm dark:shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-[#e86a17]/15 text-[#e86a17] border border-[#e86a17]/25">
                <FiTrendingUp className="text-xl" />
              </div>
              <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
                Future Plans & Improvements
              </h2>
            </div>
            <ul className="space-y-3">
              {project.improvements.map((plan, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#e86a17] shrink-0"></span>
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default ProjectDetails;
