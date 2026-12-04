import React, { useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import {
  FiDownload,
  FiMail,
  FiPhone,
  FiMapPin,
  FiExternalLink,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  profileInfo,
  resumeSkills,
  educationList,
  certificationsList,
  projects,
} from "../assets/assets";

function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Resume</h3>
            <p className="text-xs text-gray-500">
              Preview below or click Download to save as PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={profileInfo.resumeUrl}
              download="Mahinur_Milon_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm transition"
            >
              <FiDownload />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-200/70 rounded-lg transition cursor-pointer"
            >
              <RxCross2 className="text-xl" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-gray-800">
          {/* Header */}
          <div className="border-b-2 border-gray-800 pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              {profileInfo.name}
            </h2>
            <p className="text-blue-600 font-semibold text-base mt-0.5">
              Aspiring Full Stack Web Developer
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="text-blue-600 shrink-0" />
                {profileInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiPhone className="text-blue-600 shrink-0" />
                {profileInfo.phone}
              </span>
              <a
                href={`mailto:${profileInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <FiMail className="text-blue-600 shrink-0" />
                {profileInfo.email}
              </a>
              <a
                href={profileInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href={profileInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://milon-protfolio-omega-self.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
              >
                <FiExternalLink /> Portfolio
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Professional Summary
            </h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {profileInfo.resumeSummary}
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1 text-xs sm:text-sm text-gray-700">
              {resumeSkills.map((item) => (
                <p key={item.label}>
                  <span className="font-bold text-gray-900">{item.label}: </span>
                  <span>{item.value}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2.5">
              Projects
            </h4>
            <div className="space-y-3.5">
              {projects.map((proj) => (
                <div key={proj.slug} className="text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-gray-900">{proj.title}</span>
                    <div className="flex items-center gap-3 text-xs">
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
                      >
                        <FiExternalLink /> Live Link
                      </a>
                      <a
                        href={proj.code}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
                      >
                        <FaGithub /> GitHub
                      </a>
                    </div>
                  </div>
                  <p className="text-xs italic text-gray-600 mt-0.5">
                    Tech stack: {proj.tech.map((t) => t.name).join(", ")}
                  </p>
                  {proj.highlights && proj.highlights.length > 0 ? (
                    <ul className="list-disc list-inside text-xs text-gray-700 space-y-1 mt-1">
                      {proj.highlights.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-gray-700 mt-1">
                      {proj.shortDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Education
            </h4>
            {educationList.map((edu, idx) => (
              <div key={idx} className="text-xs sm:text-sm">
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="font-bold text-gray-900">{edu.degree}</span>
                  <span className="text-xs font-medium text-gray-600">
                    {edu.duration}
                  </span>
                </div>
                <ul className="list-disc list-inside text-xs text-gray-700 mt-0.5">
                  <li>{edu.institution}</li>
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications & Training */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Certifications & Training
            </h4>
            <ul className="list-disc list-inside text-xs sm:text-sm text-gray-700 space-y-1">
              {certificationsList.map((cert, idx) => (
                <li key={idx}>
                  <span className="font-bold text-gray-900">{cert.title}</span> —{" "}
                  {cert.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
