import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiExternalLink, FiArrowRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import ProjectImageCarousel from "./ProjectImageCarousel";

function ProjectCard({
  slug,
  title,
  shortDescription,
  description,
  image,
  images,
  tech,
  icons,
  demo,
  code,
  index = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.15 }}
      className="group relative bg-white dark:bg-[#1f1f1f] border border-neutral-200/90 dark:border-white/[0.08] hover:border-[#e86a17]/60 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl dark:shadow-lg dark:hover:shadow-[0_0_40px_rgba(232,106,23,0.14)] hover:-translate-y-1.5 flex flex-col justify-between"
    >
      {/* Top Browser Bar Mockup + Image */}
      <div className="relative overflow-hidden bg-neutral-100 dark:bg-[#141414]">
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-neutral-100 dark:bg-[#222222] border-b border-neutral-200 dark:border-white/[0.08]">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
          <span className="ml-2 text-[11px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
            {slug || title.toLowerCase().replace(/\s+/g, "-")}.app
          </span>
        </div>

        <ProjectImageCarousel
          images={images}
          fallbackImage={image}
          title={title}
          linkTo={`/projects/${slug}`}
          zoomOnHover
        />
      </div>

      {/* Content Section */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between mb-3 gap-2">
            <Link
              to={`/projects/${slug}`}
              className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-[#e86a17] transition-colors"
            >
              {title}
            </Link>
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-[#e86a17] transition-colors p-1 shrink-0"
              title="Open Live Project"
              aria-label={`Open live site for ${title}`}
            >
              <FiExternalLink className="text-lg" />
            </a>
          </div>

          <p className="text-neutral-600 dark:text-neutral-300/90 text-sm leading-relaxed mb-5">
            {shortDescription || description}
          </p>

          {/* Tech Badges */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold mb-2.5">
              Main Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {tech.map((item, idx) => {
                const Icon = item.icon || (icons && icons[idx]);
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 dark:bg-white/[0.05] text-neutral-800 dark:text-neutral-200 rounded-lg text-xs font-medium border border-neutral-200/80 dark:border-white/[0.08]"
                  >
                    {Icon && (
                      <Icon className="text-[#e86a17] text-sm shrink-0" />
                    )}
                    <span>{item.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4 border-t border-neutral-200/80 dark:border-white/[0.08]">
          <Link
            to={`/projects/${slug}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#141414] hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#141414] font-semibold text-sm rounded-xl shadow-md dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <span>View More / Details</span>
            <FiArrowRight className="text-base" />
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200/70 dark:bg-[#292929] dark:hover:bg-[#323232] text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white font-medium text-xs sm:text-sm rounded-xl border border-neutral-200 dark:border-white/[0.08] hover:border-[#e86a17]/50 transition"
            >
              <FiExternalLink className="text-sm" />
              <span>Live Link</span>
            </a>

            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-100 hover:bg-neutral-200/70 dark:bg-[#292929] dark:hover:bg-[#323232] text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white font-medium text-xs sm:text-sm rounded-xl border border-neutral-200 dark:border-white/[0.08] hover:border-[#e86a17]/50 transition"
            >
              <FaGithub className="text-sm" />
              <span>Client GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;
