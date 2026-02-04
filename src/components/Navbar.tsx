import React, { useState, useEffect } from "react";
import { navItems } from "../data";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which section is currently in view
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-gray-900/95 shadow-lg shadow-black/20"
            : "bg-white/95 shadow-lg shadow-pink-brand/10"
          : "bg-transparent"
      }`}
      style={{ backdropFilter: scrolled ? "blur(12px)" : "none" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#home"
            className="text-xl font-bold tracking-tight"
            style={{ color: "#F075AE" }}
          >
            Ariq<span className={darkMode ? "text-white" : "text-gray-800"}>.dev</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                  style={{
                    background: isActive ? "rgba(240,117,174,0.15)" : "transparent",
                    color: isActive
                      ? "#F075AE"
                      : darkMode ? "#9ca3af" : "#4b5563",
                    border: isActive ? "1px solid rgba(240,117,174,0.35)" : "1px solid transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Side: Dark Mode Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`w-11 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${
                darkMode ? "bg-yellow-brand" : "bg-pink-brand"
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center transition-transform duration-300 ${
                  darkMode ? "translate-x-5" : "translate-x-0"
                }`}
              >
                {darkMode ? "🌙" : "☀️"}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-1 focus:outline-none"
              aria-label="Toggle menu"
            >
              <span
                className={`block h-0.5 w-6 rounded transition-all duration-300 ${
                  darkMode ? "bg-white" : "bg-gray-700"
                } ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 rounded transition-all duration-300 ${
                  darkMode ? "bg-white" : "bg-gray-700"
                } ${mobileOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`block h-0.5 w-6 rounded transition-all duration-300 ${
                  darkMode ? "bg-white" : "bg-gray-700"
                } ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`px-4 pb-4 pt-2 flex flex-col gap-1 ${
            darkMode ? "bg-gray-900/95" : "bg-white/95"
          }`}
          style={{ backdropFilter: "blur(12px)" }}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                darkMode
                  ? "text-gray-300 hover:text-white hover:bg-white/10"
                  : "text-gray-600 hover:text-gray-900 hover:bg-pink-brand/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;