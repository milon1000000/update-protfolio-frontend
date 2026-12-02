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
      className="py-24 bg-gray-50/70 text-gray-900"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/80 rounded-full mb-3">
            Academic & Training
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Education & <span className="text-blue-600">Certifications</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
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
              className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md shrink-0">
                    <FaGraduationCap className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-600 font-semibold text-sm mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-1">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200/80">
                    {edu.duration}
                  </span>
                  {edu.status && (
                    <span className="text-xs text-gray-500 font-medium">
                      {edu.status}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                {edu.description}
              </p>

              {edu.highlights && edu.highlights.length > 0 && (
                <ul className="space-y-1.5">
                  {edu.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <FaCheckCircle className="text-blue-600 mt-1 shrink-0 text-xs" />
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
              className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200/70 shrink-0">
                  <FaCertificate className="text-xl" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-indigo-50 text-indigo-700 mb-1.5">
                    Certification & Training
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                    {cert.title}
                  </h3>
                  <p className="text-blue-600 font-semibold text-sm mt-0.5">
                    {cert.issuer}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mt-2">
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
