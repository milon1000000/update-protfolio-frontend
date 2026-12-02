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
      className="group relative bg-white border border-gray-200/90 hover:border-blue-400 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 flex flex-col justify-between"
    >
      {/* Top Browser Bar Mockup + Image */}
      <div className="relative overflow-hidden bg-gray-50">
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 border-b border-gray-200">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          <span className="ml-2 text-[11px] text-gray-500 font-mono truncate">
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
              className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors"
            >
              {title}
            </Link>
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-600 transition-colors p-1 shrink-0"
              title="Open Live Project"
              aria-label={`Open live site for ${title}`}
            >
              <FiExternalLink className="text-lg" />
            </a>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            {shortDescription || description}
          </p>

          {/* Tech Badges */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2.5">
              Main Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {tech.map((item, idx) => {
                const Icon = item.icon || (icons && icons[idx]);
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-800 rounded-lg text-xs font-medium border border-gray-200/90"
                  >
                    {Icon && <Icon className="text-blue-600 text-sm shrink-0" />}
                    <span>{item.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <Link
            to={`/projects/${slug}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-600/20 hover:shadow-blue-600/35 transition-all duration-300"
          >
            <span>View More / Details</span>
            <FiArrowRight className="text-base" />
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-blue-50 text-gray-800 hover:text-blue-700 font-medium text-xs sm:text-sm rounded-xl border border-gray-200 hover:border-blue-300 transition"
            >
              <FiExternalLink className="text-sm" />
              <span>Live Link</span>
            </a>

            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-blue-50 text-gray-800 hover:text-blue-700 font-medium text-xs sm:text-sm rounded-xl border border-gray-200 hover:border-blue-300 transition"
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
