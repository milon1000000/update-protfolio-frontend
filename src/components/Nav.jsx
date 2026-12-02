import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";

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
    <nav className="fixed top-0 left-0 z-40 w-full bg-white/90 backdrop-blur-md text-gray-900 border-b border-gray-100 py-4 px-6 sm:px-8 shadow-xs transition-all print:hidden">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-1 cursor-pointer"
        >
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Mahinur
          </span>
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-blue-600">
            Milon
          </span>
          <span className="w-2.5 h-2.5 bg-blue-600 rounded-full ml-0.5 mt-2"></span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8 font-medium text-sm">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="group relative text-gray-700 hover:text-blue-600 duration-300 py-1"
            >
              <span>{item.label}</span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile / Tablet Menu Toggle */}
        <button
          type="button"
          aria-label={showMenu ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setShowMenu((prev) => !prev)}
          className="lg:hidden flex items-center justify-center text-2xl text-gray-800 p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition"
        >
          {showMenu ? <RxCross2 /> : <TiThMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {showMenu && (
        <div className="lg:hidden mt-4 bg-white border-t border-gray-100 py-6 flex flex-col space-y-4 items-center justify-center shadow-xl rounded-b-2xl">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="text-base font-medium text-gray-800 hover:text-blue-600 duration-200 py-1"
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
