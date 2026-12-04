import React from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { profileInfo } from "../assets/assets";

function Footer() {
  return (
    <footer className="bg-[#fafafa] dark:bg-[#141414] text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-white/[0.08] py-12 transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col items-center space-y-6">
        {/* Social Icons */}
        <div className="flex space-x-6 text-2xl">
          <motion.a
            whileHover={{ scale: 1.15 }}
            href={profileInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-neutral-600 dark:text-neutral-400 hover:text-[#e86a17] transition duration-300"
          >
            <FaGithub />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.15 }}
            href={profileInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-neutral-600 dark:text-neutral-400 hover:text-[#e86a17] transition duration-300"
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.15 }}
            href={profileInfo.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-neutral-600 dark:text-neutral-400 hover:text-[#e86a17] transition duration-300"
          >
            <FaFacebook />
          </motion.a>
        </div>

        {/* Divider */}
        <div className="w-20 h-0.5 bg-gradient-to-r from-[#d15a0e] via-[#e86a17] to-amber-400 rounded-full"></div>

        {/* Copyright */}
        <p className="text-sm text-neutral-500 font-medium">
          © {new Date().getFullYear()} {profileInfo.shortName}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
