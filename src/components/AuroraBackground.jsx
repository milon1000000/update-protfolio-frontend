import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/useTheme";

function AuroraBackground({ intensity = "hero" }) {
  const { theme } = useTheme();
  const isHero = intensity === "hero";
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-300"
    >
      {/* Base Background */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          isDark ? "bg-[#141414]" : "bg-[#fafafa]"
        }`}
      />

      {/* Top-Right Smooth Warm Burnt-Orange Corner Glow */}
      <motion.div
        animate={{
          x: ["0%", "-2%", "0%"],
          y: ["0%", "2%", "0%"],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -top-36 -right-32 w-[78vw] max-w-[880px] h-[68vh] rounded-full blur-[90px] ${
          isHero
            ? isDark
              ? "opacity-95"
              : "opacity-70"
            : isDark
              ? "opacity-45"
              : "opacity-35"
        }`}
        style={{
          background: isDark
            ? "radial-gradient(circle at 75% 22%, rgba(214, 92, 24, 0.72) 0%, rgba(168, 66, 16, 0.45) 30%, rgba(92, 34, 10, 0.2) 55%, rgba(20, 20, 20, 0) 78%)"
            : "radial-gradient(circle at 75% 22%, rgba(232, 106, 23, 0.28) 0%, rgba(251, 146, 60, 0.16) 35%, rgba(250, 250, 250, 0) 75%)",
        }}
      />

      {/* Subtle Upper-Right Soft Rim */}
      <div
        className={`absolute top-0 right-0 w-[40vw] max-w-[460px] h-[260px] blur-[80px] ${
          isHero ? (isDark ? "opacity-60" : "opacity-45") : "opacity-20"
        }`}
        style={{
          background: isDark
            ? "radial-gradient(circle at 88% 10%, rgba(232, 106, 23, 0.35), transparent 72%)"
            : "radial-gradient(circle at 88% 10%, rgba(232, 106, 23, 0.18), transparent 72%)",
        }}
      />

      {/* Fine Matte Grain Texture */}
      {isDark && (
        <div className="absolute inset-0 cosmic-grain opacity-30 mix-blend-soft-light" />
      )}
    </div>
  );
}

export default AuroraBackground;
