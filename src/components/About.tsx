import React, { useState, useEffect, useRef } from "react";
import { stats } from "../data";
import cvFile from "../assets/CV_Muhammad_Ariq_Fadhil.pdf";

interface AboutProps {
  darkMode: boolean;
}

function useCountUp(target: string, duration: number = 1200) {
  const [count, setCount] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const numVal = parseInt(target.replace(/[^0-9]/g, ""), 10);
        const suffix = target.replace(/[0-9]/g, "");
        const startTime = performance.now();

        const animate = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * numVal) + suffix);
          if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
        observer.unobserve(entry.target);
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, count };
}

const StatCard: React.FC<{ value: string; label: string; darkMode: boolean }> = ({
  value,
  label,
  darkMode,
}) => {
  const { ref, count } = useCountUp(value);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center p-5 rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-default"
      style={{
        background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(240,117,174,0.08)",
        border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(240,117,174,0.2)",
      }}
    >
      <span
        className="text-3xl sm:text-4xl font-extrabold"
        style={{ color: "#F075AE" }}
      >
        {count}
      </span>
      <span
        className="text-sm font-medium mt-1 text-center"
        style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
      >
        {label}
      </span>
    </div>
  );
};

const About: React.FC<AboutProps> = ({ darkMode }) => {
  return (
    <section
      id="about"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: darkMode ? "#16162a" : "#fff" }}
    >
      <div
        className="absolute rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          width: 260,
          height: 260,
          background: "#F7DB91",
          bottom: "-60px",
          right: "-60px",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: darkMode ? "rgba(155,194,100,0.15)" : "rgba(155,194,100,0.12)",
              color: "#9BC264",
              border: "1px solid rgba(155,194,100,0.3)",
            }}
          >
            About Me
          </span>
          <h2
            className="text-4xl sm:text-5xl font-extrabold"
            style={{ color: darkMode ? "#fff" : "#1a1a2e" }}
          >
            Who am I?
          </h2>
        </header>

        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12">
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: darkMode ? "#c4c4c4" : "#5a5a6e" }}
          >
            Saya adalah seorang{" "}
            <span className="font-semibold" style={{ color: "#F075AE" }}>
              Front-End & Back-End Developer
            </span>{" "}
            dengan passion yang besar dalam menciptakan solusi digital yang
            inovatif. Dengan pengalaman 1 tahun di dunia web development, saya
            terus belajar dan berkembang untuk mewujudkan ide-ide menjadi produk
            digital yang nyata.
          </p>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: darkMode ? "#c4c4c4" : "#5a5a6e" }}
          >
            Saya percaya bahwa teknologi harus membuat hidup lebih mudah.
            Itulah mengapa saya selalu berfokus pada menciptakan aplikasi yang
            tidak hanya terlihat indah, tetapi juga mudah digunakan dan
            memberikan nilai nyata bagi pengguna.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-lg mx-auto mb-12">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} darkMode={darkMode} />
          ))}
        </div>

        {/* CV Download Button - Now Active */}
        <div className="text-center">
          <a
            href={cvFile}
            download="CV_Muhammad_Ariq_Fadhil.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:scale-110 hover:shadow-2xl cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #F075AE, #9BC264)",
              color: "#fff",
              boxShadow: "0 4px 20px rgba(240,117,174,0.4)",
            }}
            aria-label="Download CV"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;