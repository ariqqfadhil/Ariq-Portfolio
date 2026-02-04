import React, { useState, useEffect, useRef } from "react";
import { skills, SkillLevel } from "../data";

interface SkillsProps {
  darkMode: boolean;
}

const levelConfig: Record<
  SkillLevel,
  { percent: number; color: string; bgColor: string }
> = {
  Novice: { percent: 25, color: "#fff", bgColor: "#F7DB91" },
  Intermediate: { percent: 55, color: "#fff", bgColor: "#9BC264" },
  Advanced: { percent: 80, color: "#fff", bgColor: "#F075AE" },
  Expert: { percent: 100, color: "#fff", bgColor: "#1a1a2e" },
};

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: darkMode ? "#16162a" : "#fff" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          width: 240,
          height: 240,
          background: "#F075AE",
          bottom: "-50px",
          left: "-50px",
        }}
      />
      <div
        className="absolute rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          width: 180,
          height: 180,
          background: "#9BC264",
          top: "-40px",
          right: "-40px",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-6">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: darkMode ? "rgba(247,219,145,0.15)" : "rgba(247,219,145,0.2)",
              color: darkMode ? "#F7DB91" : "#b08a00",
              border: "1px solid rgba(247,219,145,0.35)",
            }}
          >
            Tech Stack
          </span>
          <h2
            className="text-4xl sm:text-5xl font-extrabold"
            style={{ color: darkMode ? "#fff" : "#1a1a2e" }}
          >
            Tools & <span style={{ color: "#9BC264" }}>Skills</span>
          </h2>
          <p
            className="mt-3 text-base max-w-xl mx-auto"
            style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
          >
            Teknologi dan tools yang saya kuasai
          </p>
        </div>

        {/* Level Legend */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-10">
          {(["Novice", "Intermediate", "Advanced", "Expert"] as SkillLevel[]).map(
            (level) => (
              <div key={level} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ background: levelConfig[level].bgColor }}
                />
                <span
                  className="text-xs font-semibold"
                  style={{ color: darkMode ? "#ccc" : "#5a5a6e" }}
                >
                  {level}
                </span>
              </div>
            )
          )}
        </div>

        {/* Skill Cards */}
        <div className="flex flex-col gap-4">
          {skills.map((skill, index) => {
            const config = levelConfig[skill.level];
            return (
              <div
                key={skill.name}
                className="rounded-2xl p-4 sm:p-5 transition-all duration-500 hover:scale-[1.03] hover:shadow-xl cursor-default"
                style={{
                  background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.9)",
                  border: darkMode
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(240,117,174,0.15)",
                  boxShadow: darkMode
                    ? "0 2px 12px rgba(0,0,0,0.15)"
                    : "0 2px 12px rgba(240,117,174,0.06)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s, scale 0.3s ease, box-shadow 0.3s ease`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  {/* Icon + Name */}
                  <div className="flex items-center gap-3">
                    <span
                      className="text-xl w-9 h-9 flex items-center justify-center rounded-xl"
                      style={{
                        background: darkMode
                          ? "rgba(240,117,174,0.12)"
                          : "rgba(240,117,174,0.1)",
                      }}
                    >
                      {skill.icon}
                    </span>
                    <span
                      className="font-bold text-base"
                      style={{ color: darkMode ? "#fff" : "#1a1a2e" }}
                    >
                      {skill.name}
                    </span>
                  </div>

                  {/* Level Badge */}
                  <span
                    className="px-3 py-0.5 rounded-full text-xs font-bold"
                    style={{
                      background: skill.level === "Expert"
                        ? (darkMode ? "#F075AE" : "#1a1a2e")
                        : config.bgColor,
                      color: "#fff",
                    }}
                  >
                    {skill.level}
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="w-full h-2.5 rounded-full overflow-hidden"
                  style={{
                    background: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: visible ? `${config.percent}%` : "0%",
                      background: `linear-gradient(90deg, ${config.bgColor}, ${config.bgColor}cc)`,
                      transitionDelay: `${index * 0.08 + 0.3}s`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;