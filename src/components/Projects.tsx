import React, { useState, useEffect, useRef } from "react";
import { projects } from "../data";

// Import logos dengan path yang benar
import bloxtoryLogo from "../assets/bloxtory_logo.png";
import intellicoLogo from "../assets/intellicologo.png";
import pintarLogo from "../assets/pintarepairlogo.png";
import wastecutLogo from "../assets/wastecutlogo.png";

interface ProjectsProps {
  darkMode: boolean;
}

// PENTING: Key harus sama persis dengan yang di data.ts
const logoMap: Record<string, string> = {
  "/src/assets/intellicologo.png": intellicoLogo,
  "/src/assets/bloxtory_logo.png": bloxtoryLogo,
  "/src/assets/wastecutlogo.png": wastecutLogo,
  "/src/assets/pintarepairlogo.png": pintarLogo,
};

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: darkMode ? "#1a1a2e" : "#FFFDCE" }}
    >
      <div
        className="absolute rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: "#9BC264",
          top: "-80px",
          left: "-80px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: darkMode ? "rgba(240,117,174,0.15)" : "rgba(240,117,174,0.12)",
              color: "#F075AE",
              border: "1px solid rgba(240,117,174,0.3)",
            }}
          >
            Featured Projects
          </span>
          <h2
            className="text-4xl sm:text-5xl font-extrabold"
            style={{ color: darkMode ? "#fff" : "#1a1a2e" }}
          >
            Things I've <span style={{ color: "#F075AE" }}>Built</span>
          </h2>
          <p
            className="mt-3 text-base max-w-xl mx-auto"
            style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
          >
            Beberapa proyek unggulan yang telah saya kerjakan
          </p>
        </div>

        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
              style={{
                background: darkMode ? "rgba(255,255,255,0.04)" : "#fff",
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.1)"
                  : "1px solid rgba(240,117,174,0.15)",
                boxShadow: darkMode
                  ? "0 4px 24px rgba(0,0,0,0.2)"
                  : "0 4px 24px rgba(240,117,174,0.08)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s cubic-bezier(.22,1,.36,1) ${index * 0.12}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${index * 0.12}s, box-shadow 0.3s ease, translate 0.5s cubic-bezier(.22,1,.36,1)`,
              }}
            >
              <div
                className="h-1.5 w-full transition-all duration-300 group-hover:h-2"
                style={{
                  background: `linear-gradient(90deg, #F075AE, #F7DB91, #9BC264)`,
                }}
              />

              <div className="p-6">
                <div className="flex flex-col items-center gap-4 mb-4">
                  {logoMap[project.logo] ? (
                    <img
                      src={logoMap[project.logo]}
                      alt={`${project.title} logo`}
                      className="w-20 h-20 object-contain rounded-xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-3"
                      style={{
                        background: darkMode ? "rgba(240,117,174,0.08)" : "rgba(240,117,174,0.06)",
                        padding: "8px",
                      }}
                      onError={(e) => {
                        console.error(`Failed to load image for ${project.title}:`, project.logo);
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div
                      className="w-20 h-20 flex items-center justify-center rounded-xl text-3xl transition-all duration-500 group-hover:scale-125"
                      style={{
                        background: darkMode ? "rgba(240,117,174,0.08)" : "rgba(240,117,174,0.06)",
                      }}
                    >
                      📦
                    </div>
                  )}
                  <h3
                    className="text-lg font-bold leading-snug text-center transition-colors duration-300"
                    style={{ 
                      color: darkMode ? "#fff" : "#1a1a2e",
                    }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p
                  className="text-sm leading-relaxed mb-4 line-clamp-3 text-center"
                  style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-0.5 rounded-full text-xs font-semibold transition-all duration-300 group-hover:scale-105"
                      style={{
                        background: darkMode ? "rgba(155,194,100,0.12)" : "rgba(155,194,100,0.15)",
                        color: darkMode ? "#9BC264" : "#5a8a2a",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-110 hover:shadow-lg"
                    style={{
                      background: darkMode ? "rgba(240,117,174,0.15)" : "rgba(240,117,174,0.1)",
                      color: "#F075AE",
                      border: "1px solid rgba(240,117,174,0.3)",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    See on GitHub
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-110 hover:shadow-xl"
                      style={{
                        background: "linear-gradient(135deg, #F075AE, #9BC264)",
                        color: "#fff",
                        boxShadow: "0 2px 12px rgba(240,117,174,0.3)",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      View Site
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;