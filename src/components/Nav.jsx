import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/useTheme";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

function Nav() {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setShowMenu(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 z-40 w-full bg-white/85 dark:bg-[#141414]/80 backdrop-blur-xl text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-white/[0.08] py-4 px-6 sm:px-8 transition-colors duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-1 cursor-pointer"
        >
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            Mahinur
          </span>
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#e86a17]">
            Milon
          </span>
          <span className="w-2 h-2 bg-[#e86a17] rounded-full ml-1 mt-2 shadow-[0_0_10px_#e86a17]"></span>
        </a>

        {/* Desktop Links + Theme Toggle */}
        <div className="hidden lg:flex items-center space-x-8 font-medium text-sm">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="group relative text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white duration-300 py-1"
            >
              <span>{item.label}</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-[#e86a17] to-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-[#1f1f1f] dark:hover:bg-[#292929] border border-neutral-200 dark:border-white/10 hover:border-[#e86a17]/50 text-neutral-700 dark:text-neutral-200 transition-all cursor-pointer"
          >
            {isDark ? (
              <>
                <FiSun className="text-base text-[#e86a17]" />
                <span className="text-xs font-semibold">Light</span>
              </>
            ) : (
              <>
                <FiMoon className="text-base text-[#e86a17]" />
                <span className="text-xs font-semibold">Dark</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-lg bg-neutral-100 dark:bg-[#1f1f1f] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-200 hover:border-[#e86a17]/50 cursor-pointer transition"
          >
            {isDark ? (
              <FiSun className="text-lg text-[#e86a17]" />
            ) : (
              <FiMoon className="text-lg text-[#e86a17]" />
            )}
          </button>

          <button
            type="button"
            aria-label={showMenu ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setShowMenu((prev) => !prev)}
            className="flex items-center justify-center text-2xl text-neutral-800 dark:text-neutral-200 p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer transition"
          >
            {showMenu ? <RxCross2 /> : <TiThMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {showMenu && (
        <div className="lg:hidden mt-4 bg-white/95 dark:bg-[#181818]/95 backdrop-blur-xl border border-neutral-200 dark:border-white/10 py-6 flex flex-col space-y-4 items-center justify-center shadow-2xl rounded-2xl">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="text-base font-medium text-neutral-700 dark:text-neutral-200 hover:text-[#e86a17] duration-200 py-1"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Nav;
