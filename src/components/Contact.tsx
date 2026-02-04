import React from "react";
import { socialLinks } from "../data";

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  return (
    <section
      id="contact"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: darkMode ? "#1a1a2e" : "#FFFDCE" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          width: 280,
          height: 280,
          background: "#F075AE",
          top: "-60px",
          right: "-60px",
        }}
      />
      <div
        className="absolute rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          width: 200,
          height: 200,
          background: "#9BC264",
          bottom: "-50px",
          left: "-50px",
        }}
      />

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        {/* Section Badge */}
        <span
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
          style={{
            background: darkMode ? "rgba(240,117,174,0.15)" : "rgba(240,117,174,0.12)",
            color: "#F075AE",
            border: "1px solid rgba(240,117,174,0.3)",
          }}
        >
          Contact
        </span>

        {/* Heading */}
        <h2
          className="text-4xl sm:text-5xl font-extrabold mb-4"
          style={{ color: darkMode ? "#fff" : "#1a1a2e" }}
        >
          Let's <span style={{ color: "#F075AE" }}>Work</span> Together!
        </h2>

        {/* Subtext */}
        <p
          className="text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
          style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
        >
          Tertarik untuk berkolaborasi atau punya pertanyaan? Jangan ragu untuk
          menghubungi saya. Saya senang mendengar dari Anda.
        </p>

        {/* Email CTA Card */}
        <div
          className="rounded-2xl p-8 mb-8 mx-auto max-w-md transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          style={{
            background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.85)",
            border: darkMode
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid rgba(240,117,174,0.2)",
            boxShadow: darkMode
              ? "0 8px 32px rgba(0,0,0,0.2)"
              : "0 8px 32px rgba(240,117,174,0.1)",
          }}
        >
          <div className="text-4xl mb-3">✉️</div>
          <p
            className="text-sm mb-5"
            style={{ color: darkMode ? "#aaa" : "#6b6b7f" }}
          >
            Kirim pesan langsung ke email saya
          </p>
          <a
            href="mailto:worklifeariqfadhil@gmail.com"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-base shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #F075AE, #9BC264)",
              boxShadow: "0 4px 20px rgba(240,117,174,0.4)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              Send Email
            </span>
          </a>
          <p
            className="text-xs mt-3"
            style={{ color: darkMode ? "#666" : "#999" }}
          >
            worklifeariqfadhil@gmail.com
          </p>
        </div>

        {/* Social Links Row */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-125 hover:-translate-y-2 hover:shadow-lg"
              style={{
                background: darkMode ? "rgba(255,255,255,0.08)" : "rgba(240,117,174,0.1)",
                color: darkMode ? "#fff" : "#5a5a6e",
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.12)"
                  : "1px solid rgba(240,117,174,0.25)",
              }}
              dangerouslySetInnerHTML={{ __html: link.icon }}
            />
          ))}
        </div>
      </div>

      {/* Professional Footer */}
      <footer className="text-center">
        <div
          className="inline-block px-6 py-3 rounded-lg"
          style={{
            background: darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
            border: darkMode ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.05)",
          }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: darkMode ? "#888" : "#666" }}
          >
            © 2026 Muhammad Ariq Fadhil. All rights reserved.
          </p>
          <p
            className="text-xs mt-1"
            style={{ color: darkMode ? "#666" : "#999" }}
          >
            Designed & Built with passion
          </p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;