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

function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-white text-gray-900 pt-28">
        <div className="container mx-auto px-6 max-w-3xl py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Project Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The project you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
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
    <div className="min-h-screen flex flex-col justify-between bg-gray-50/50 text-gray-900 pt-24">
      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="container mx-auto px-6 max-w-5xl py-10 sm:py-14"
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600 bg-white border border-gray-200 hover:border-blue-300 px-4 py-2 rounded-xl shadow-2xs mb-8 transition cursor-pointer"
        >
          <FiArrowLeft />
          <span>Back to Projects</span>
        </button>

        {/* Project Hero Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-lg mb-8">
          <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-100 border-b border-gray-200">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span className="ml-2 text-xs text-gray-500 font-mono">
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
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 rounded-full mb-2">
                  Project Case Study
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  {project.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-600/20 transition"
                >
                  <FiExternalLink />
                  <span>Live Project</span>
                </a>

                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-gray-50 text-gray-800 hover:text-blue-600 font-semibold text-sm rounded-xl border border-gray-300 hover:border-blue-300 transition"
                >
                  <FaGithub className="text-base" />
                  <span>Client Repository</span>
                </a>
              </div>
            </div>

            {/* Brief Description */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                Project Overview
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            {/* Main Technology Stack */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">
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
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-50 hover:bg-blue-50 text-gray-800 hover:text-blue-700 rounded-xl text-sm font-medium border border-gray-200 hover:border-blue-300 transition"
                    >
                      {Icon && <Icon className="text-blue-600 text-base shrink-0" />}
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
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/70">
                <FiAlertTriangle className="text-xl" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Challenges Faced
              </h2>
            </div>
            <ul className="space-y-3">
              {project.challenges.map((challenge, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-gray-600 leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Potential Improvements & Future Plans */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200/70">
                <FiTrendingUp className="text-xl" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Future Plans & Improvements
              </h2>
            </div>
            <ul className="space-y-3">
              {project.improvements.map((plan, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-gray-600 leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.main>

      <Footer />
    </div>
  );
}

export default ProjectDetails;
