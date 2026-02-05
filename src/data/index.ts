// ─── Types ───────────────────────────────────────────────────────────────────

export type SkillLevel = "Novice" | "Intermediate" | "Advanced" | "Expert";

export interface Skill {
  name: string;
  level: SkillLevel;
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  repoUrl: string;
  demoUrl?: string;
  tags: string[];
  logo: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// ─── Social Links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/ariqqfadhil",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/muhammad-ariq-fadhil-737312339/",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/ariqqfadhil",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const skills: Skill[] = [
  { name: "HTML/CSS", level: "Advanced", icon: "🌐" },
  { name: "JavaScript", level: "Intermediate", icon: "⚡" },
  { name: "TypeScript", level: "Intermediate", icon: "📘" },
  { name: "React", level: "Intermediate", icon: "⚛️" },
  { name: "Tailwind CSS", level: "Intermediate", icon: "🎨" },
  { name: "Node.js", level: "Intermediate", icon: "🟢" },
  { name: "Java", level: "Intermediate", icon: "☕" },
  { name: "MongoDB", level: "Novice", icon: "🍃" },
  { name: "Git/GitHub", level: "Advanced", icon: "🔀" },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Intellico Back-End Service",
    description:
      "Back-end service untuk sistem rekomendasi produk telekomunikasi. Berisi API yang mengelola integrasi dengan model Machine Learning, pengolahan data, serta endpoint untuk aplikasi Front-End. Dibangun dengan arsitektur terstruktur untuk performa dan skalabilitas.",
    repoUrl: "https://github.com/ariqqfadhil/telco-recommendation-backend",
    tags: ["Node.js", "API", "Machine Learning", "Back-End"],
    logo: "/src/assets/intellicologo.png",
  },
  {
    title: "Bloxtory",
    description:
      "Platform berbagi cerita berbasis lokasi di mana setiap pengguna dapat berbagi pengalaman, momen, dan cerita mereka dari berbagai tempat di seluruh dunia. Jelajahi dan terhubung melalui narasi berbasis lokasi yang bermakna.",
    repoUrl: "https://github.com/ariqqfadhil/Bloxtory",
    demoUrl: "https://bloxtory.netlify.app/",
    tags: ["JavaScript", "Location-Based", "Full-Stack", "Social"],
    logo: "/src/assets/bloxtory_logo.png",
  },
  {
    title: "WasteCut",
    description:
      "Platform web yang menghubungkan pegiat lingkungan di seluruh Indonesia untuk bersama-sama mengurangi sampah dan menciptakan masa depan yang lebih hijau. Dilengkapi fitur komunitas, blog edukatif, dan informasi kontak untuk gerakan zero waste.",
    repoUrl: "https://github.com/ariqqfadhil/WasteCut",
    demoUrl: "https://wastecut.netlify.app/",
    tags: ["React", "Community", "Environment", "Indonesia"],
    logo: "/src/assets/wastecutlogo.png",
  },
  {
    title: "PintarRepair",
    description:
      "An innovative digital platform integrating mobile phone and laptop repair services with a transparent, efficient, and automated system. Addresses conventional repair issues like lack of cost transparency and communication between users and technicians.",
    repoUrl: "https://github.com/ariqqfadhil/PintarRepair",
    tags: ["Mobile App", "Service Platform", "Automation", "UX"],
    logo: "/src/assets/pintarepairlogo.png",
  },
];

// ─── About Stats ─────────────────────────────────────────────────────────────

export const stats = [
  { value: "1+", label: "Tahun Pengalaman" },
  { value: "10+", label: "Proyek Selesai" },
  { value: "8+", label: "Tech Stack" },
];