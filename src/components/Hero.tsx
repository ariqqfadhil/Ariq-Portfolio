import React from "react";
import { socialLinks } from "../data";

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
      style={{ background: darkMode ? "#1a1a2e" : "#FFFDCE" }}
    >
      {/* Animated Background Blobs */}
      <div
        className="absolute rounded-full opacity-60 blur-3xl pointer-events-none"
        style={{
          width: 340,
          height: 340,
          background: "#F075AE",
          top: "8%",
          left: "-10%",
          animation: "floatBlob1 7s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full opacity-50 blur-3xl pointer-events-none"
        style={{
          width: 280,
          height: 280,
          background: "#9BC264",
          bottom: "10%",
          right: "-8%",
          animation: "floatBlob2 9s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full opacity-40 blur-2xl pointer-events-none"
        style={{
          width: 200,
          height: 200,
          background: "#F7DB91",
          top: "55%",
          left: "15%",
          animation: "floatBlob3 6s ease-in-out infinite",
        }}
      />

      {/* Floating Decorative Dots */}
      {[
        { top: "12%", left: "18%", size: 12, color: "#F075AE", delay: "0s" },
        { top: "25%", left: "75%", size: 8, color: "#9BC264", delay: "1s" },
        { top: "70%", left: "80%", size: 14, color: "#F7DB91", delay: "0.5s" },
        { top: "78%", left: "20%", size: 10, color: "#F075AE", delay: "1.5s" },
        { top: "45%", left: "88%", size: 6, color: "#9BC264", delay: "2s" },
      ].map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: dot.size,
            height: dot.size,
            background: dot.color,
            top: dot.top,
            left: dot.left,
            animation: `pulse 2s ease-in-out ${dot.delay} infinite`,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Greeting badge */}
        <div
          className="inline-block mb-5 px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{
            background: darkMode ? "rgba(240,117,174,0.15)" : "rgba(240,117,174,0.12)",
            color: "#F075AE",
            border: "1px solid rgba(240,117,174,0.3)",
            animation: "heroFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.1s both",
          }}
        >
          Hi there, I'm
        </div>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-3"
          style={{
            color: darkMode ? "#ffffff" : "#1a1a2e",
            animation: "heroFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.25s both",
          }}
        >
          Muhammad{" "}
          <span style={{ color: "#F075AE" }}>Ariq</span>{" "}
          <span style={{ color: "#9BC264" }}>Fadhil</span>
        </h1>

        {/* Role */}
        <p
          className="text-xl sm:text-2xl font-semibold mb-4"
          style={{
            color: "#F075AE",
            animation: "heroFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.4s both",
          }}
        >
          Front-End & Back-End Developer
        </p>

        {/* Description */}
        <p
          className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8"
          style={{
            color: darkMode ? "#c4c4c4" : "#5a5a6e",
            animation: "heroFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.5s both",
          }}
        >
          Passionate about building innovative and beautiful digital solutions.
          I love turning ideas into reality with clean code and great design.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10"
          style={{ animation: "heroFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.6s both" }}
        >
          <a
            href="#projects"
            className="group px-7 py-3 rounded-full text-white font-semibold text-base shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #F075AE, #9BC264)",
              boxShadow: "0 4px 20px rgba(240,117,174,0.4)",
            }}
          >
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              See My Projects
            </span>
          </a>
          <a
            href="#contact"
            className="group px-7 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
            style={{
              border: "2px solid #F075AE",
              color: "#F075AE",
              background: "transparent",
            }}
          >
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              Contact Me
            </span>
          </a>
        </div>

        {/* Social Links */}
        <div
          className="flex items-center justify-center gap-4"
          style={{ animation: "heroFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.75s both" }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-translate-y-2 hover:shadow-lg"
              style={{
                background: darkMode ? "rgba(255,255,255,0.08)" : "rgba(240,117,174,0.1)",
                color: darkMode ? "#ffffff" : "#5a5a6e",
                border: darkMode ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(240,117,174,0.25)",
              }}
              dangerouslySetInnerHTML={{ __html: link.icon }}
            />
          ))}
        </div>
      </div>

      {/* Scroll Hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs font-medium" style={{ color: darkMode ? "#aaa" : "#999" }}>
          Scroll
        </span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={darkMode ? "#aaa" : "#999"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Keyframe Styles */}
      <style>{`
        @keyframes heroFadeUp {
          0% { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatBlob1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, 30px) scale(1.08); }
        }
        @keyframes floatBlob2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-35px, -25px) scale(1.06); }
        }
        @keyframes floatBlob3 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(20px, -30px) scale(1.1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.4); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Hero;