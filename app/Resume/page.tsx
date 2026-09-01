/* eslint-disable react/jsx-no-undef */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect, JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Code, GraduationCap, UserCircle, Smartphone } from "lucide-react";
import { Bodoni_Moda } from "next/font/google";
import Image from "next/image";
import {
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiAwsamplify,
  SiDocker,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiBootstrap,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiFigma,
  SiExpress,
  SiRedis,
  SiRedux,
  SiGithub,
  SiVercel,
  SiStripe,
  SiOdoo
} from "react-icons/si";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-bodoni",
});

// Interfaces
interface ExperienceItem {
  year: string;
  title: string;
  org: string;
  desc: string;
  icon: string;
}

interface EducationItem {
  degree: string;
  year: string;
  school: string;
  icon: string;
}

interface AboutMeItem {
  title: string;
  desc: string;
}

interface SkillItem {
  name: string;
  icon: JSX.Element;
}

// Particle Component — small gold specks instead of neon dots
const Particle = ({ x, y, size, color }: { x: number; y: number; size: number; color: string }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, backgroundColor: color }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.5, x, y }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1.5 }}
  />
);

// Tabs Definition
type TabType = {
  id: string;
  label: string;
  icon: any;
  content: ExperienceItem[] | EducationItem[] | AboutMeItem | SkillItem[];
};

const tabs: TabType[] = [
  {
    id: "experience",
    label: "Experience",
    icon: Briefcase,
    content: [
      {
        year: "2021 – 2022",
        title: "Front-End Developer Intern",
        org: "Software Company",
        desc: "Built responsive UIs for enterprise applications using React and JavaScript. Improved page load performance and UX consistency across production codebases.",
        icon: "💻"
      },
      {
        year: "2022 – 2023",
        title: "Full-Stack Developer",
        org: "Freelance",
        desc: "Architected and delivered scalable full-stack platforms with REST APIs, JWT auth, and cloud deployment. Integrated Odoo ERP across a complete retail system, syncing e-commerce, POS, and inventory in real time.",
        icon: "🌐"
      },
      {
        year: "2023 – 2024",
        title: "Flutter & AI/ML Mobile Developer",
        org: "Freelance / Personal Projects",
        desc: "Designed and shipped AI/ML-integrated mobile apps using Flutter with GetX and BLoC architecture, embedding TensorFlow/PyTorch models for real-time predictive features.",
        icon: "🤖"
      },
      {
        year: "2025",
        title: "Independent Projects & Open-Source Development",
        org: "Self-Directed",
        desc: "Published and optimized production-level projects on GitHub, including a full retail system, an HR recruitment platform, and AI-powered applications, while completing a B.Sc. in Information Engineering.",
        icon: "🚀"
      },
      {
        year: "2026 – Present",
        title: "IT Support Specialist",
        org: "Next International",
        desc: "Resolving 30+ IT support requests weekly across software, hardware, and network issues. Reduced repeat support requests by an estimated 40% through permanent fixes and staff training.",
        icon: "🛠️"
      }
    ]
  },
  {
    id: "skills",
    label: "Skills",
    icon: Code,
    content: [
      { name: "Next.js", icon: <SiNextdotjs className="text-[#2B2521]" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-green-700" /> },
      { name: "Express.js", icon: <SiExpress className="text-[#2B2521]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-700" /> },
      { name: "SQL Server", icon: <SiHtml5 className="text-blue-700" /> },
      { name: "Redis", icon: <SiRedis className="text-[#B0202C]" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-700" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-600" /> },
      { name: "HTML", icon: <SiHtml5 className="text-orange-600" /> },
      { name: "CSS", icon: <SiCss3 className="text-blue-600" /> },
      { name: "React.js", icon: <SiReact className="text-cyan-700" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-700" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-blue-600" /> },
      { name: "Flutter", icon: <SiFlutter className="text-blue-600" /> },
      { name: "Dart", icon: <SiDart className="text-blue-700" /> },
      { name: "Flutter State (GetX, BLoC)", icon: <SiFlutter className="text-blue-600" /> },
      { name: "React Native", icon: <Smartphone className="text-cyan-700" /> },
      { name: "AWS", icon: <SiAwsamplify className="text-orange-600" /> },
      { name: "Vercel", icon: <SiVercel className="text-[#2B2521]" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-600" /> },
      { name: "Redux / Zustand / React Query", icon: <SiRedux className="text-purple-700" /> },
      { name: "Odoo ERP API", icon: <SiOdoo className="text-purple-700" /> },
      { name: "Stripe / Payments", icon: <SiStripe className="text-indigo-700" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-700" /> },
      { name: "UI/UX Design", icon: <SiFigma className="text-yellow-600" /> },
      { name: "Git & GitHub", icon: <SiGithub className="text-[#2B2521]" /> }
    ]
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    content: [
      { degree: "B.Sc. in Information Engineering", year: "2020 – 2025", school: "Al-Hawash Private University", icon: "🎓" },
      { degree: "AI & Machine Learning Essentials", year: "2023", school: "Coursera", icon: "🤖" },
      { degree: "Flutter Mobile Development Bootcamp", year: "2024", school: "Darrebni", icon: "📱" },
      { degree: "Cloud DevOps & Deployment", year: "2024", school: "Udemy", icon: "☁️" },
      { degree: "UI/UX Design Fundamentals", year: "2025", school: "Workshops", icon: "🎨" }
    ]
  },
  {
    id: "aboutme",
    label: "About Me",
    icon: UserCircle,
    content: {
      title: "Hello!",
      desc: "I am a Software Engineer with hands-on experience building and deploying production-grade web and mobile systems, including a live HR recruitment & customer-feedback platform and a live retail ecosystem with Odoo ERP sync. Skilled in Next.js, Node.js, Flutter, TypeScript, and MongoDB, I create scalable, performant, and user-friendly digital solutions."
    }
  }
];

export default function UltraTabsProPlus() {
  const [activeTab, setActiveTab] = useState("experience");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particleSeeds, setParticleSeeds] = useState<
    { baseX: number; baseY: number; size: number; opacity: number }[]
  >([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Generate particle randomness only on the client, after mount, so the
  // server-rendered markup and the client's first render match exactly
  // (both render zero particles). This avoids a hydration mismatch.
  useEffect(() => {
    const seeds = Array.from({ length: 30 }).map(() => ({
      baseX: Math.random() * 1600 - 800,
      baseY: Math.random() * 900 - 450,
      size: Math.random() * 5 + 2,
      opacity: Math.random() * 0.35,
    }));
    setParticleSeeds(seeds);
  }, []);

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <section className="relative min-h-screen pt-32 px-6 lg:px-16 py-20 bg-[#FAF7F2] overflow-hidden">
      {/* Ambient gold glow, subtle, tracks the cursor */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ background: `radial-gradient(circle at ${mousePos.x / 20}px ${mousePos.y / 20}px, rgba(176,141,87,0.12), transparent)` }}
        animate={{ rotate: mousePos.x / 80, scale: 1 + mousePos.y / 10000 }}
        transition={{ duration: 0.8 }}
      />

      {/* Particles */}
      {particleSeeds.map((p, i) => (
        <Particle
          key={i}
          x={p.baseX + mousePos.x / 15}
          y={p.baseY + mousePos.y / 15}
          size={p.size}
          color={`rgba(176,141,87,${p.opacity})`}
        />
      ))}

      <div className="relative z-10 text-center mb-12">
        <span className="text-[11px] font-medium tracking-[0.4em] text-[#8A7E6E] uppercase">
          Why work with me
        </span>
        <h2
          className={`${bodoni.className} italic mt-4 text-5xl lg:text-6xl font-medium text-[#2B2521] leading-[1.05]`}
        >
          Why hire me?
        </h2>
        <div className="w-16 h-[1.5px] bg-[#B0202C] mx-auto mt-6" />
      </div>

      {/* Tabs Navigation */}
      <div className="flex justify-center gap-6 border-b border-[#B08D57]/25 pb-4 mb-12 overflow-x-auto relative z-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-[0.1em] uppercase transition-all duration-300 whitespace-nowrap ${
                isActive ? "text-[#B0202C]" : "text-[#8A7E6E] hover:text-[#2B2521]"
              }`}
            >
              <motion.div
                animate={{ scale: isActive ? 1.15 : 1, rotate: isActive ? 360 : 0 }}
                transition={{ duration: 0.6 }}
              >
                <Icon size={18} />
              </motion.div>
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#B0202C]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.97 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          {/* Experience */}
          {activeTab === "experience" && (
            <div className="grid lg:grid-cols-3 gap-8">
              {(activeTabData.content as ExperienceItem[]).map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-[#F1ECE2]/40 border border-[#B08D57]/25 p-6 hover:border-[#B0202C]/50 transition-colors duration-300 cursor-default"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 70 }}
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#B0202C] font-medium">{item.year}</span>
                  <h3 className={`${bodoni.className} italic text-2xl text-[#2B2521] mt-2`}>{item.title}</h3>
                  <p className="text-[#8A7E6E] text-sm font-medium mt-1">{item.org}</p>
                  <p className="text-[#4A4238] mt-2 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Skills */}
          {activeTab === "skills" && (
            <div className="grid lg:grid-cols-3 gap-6">
              {(activeTabData.content as SkillItem[]).map((skill, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center justify-center gap-2 p-6 bg-[#F1ECE2]/40 border border-[#B08D57]/20 hover:border-[#B0202C]/50 transition-colors duration-300 cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 80 }}
                >
                  <div className="text-3xl">{skill.icon}</div>
                  <span className="text-[#2B2521] font-medium text-sm tracking-wide text-center">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          )}

          {/* Education */}
          {activeTab === "education" && (
            <div className="grid lg:grid-cols-3 gap-8">
              {(activeTabData.content as EducationItem[]).map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-[#F1ECE2]/40 border border-[#B08D57]/25 p-6 hover:border-[#B0202C]/50 transition-colors duration-300 cursor-default"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 70 }}
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#B0202C] font-medium">{item.year}</span>
                  <h3 className={`${bodoni.className} italic text-xl text-[#2B2521] mt-2`}>{item.degree}</h3>
                  <p className="text-[#4A4238] mt-1 text-sm">{item.school}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* About Me */}
          {activeTab === "aboutme" && (
            <div className="relative border border-[#B08D57]/25 bg-[#F1ECE2]/30 p-8 lg:p-12 max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
              {/* Sidebar */}
              <div className="lg:w-1/3 flex flex-col items-center text-center">
                <div className="relative w-40 h-40 rounded-full overflow-hidden border border-[#B08D57]/60 mb-6 transition-transform duration-500 hover:scale-105">
                  <Image
                    src={(activeTabData.content as any).photo || "/photo_2025-10-02_16-11-03.jpg"}
                    alt="Giselle Georges"
                    fill
                    className="object-cover grayscale contrast-[1.05]"
                    sizes="160px"
                  />
                </div>
                <h3 className={`${bodoni.className} italic text-3xl text-[#2B2521] mb-2`}>Giselle Georges</h3>
                <p className="text-[#8A7E6E] text-sm tracking-wide mb-4 text-center">
                  Software Engineer · Full-Stack &amp; Mobile Developer
                </p>

                <div className="mt-4 space-y-3 w-full px-2 text-left text-sm">
                  <p><span className="font-medium text-[#B0202C] uppercase tracking-wide text-[10px] block">Phone</span><span className="text-[#2B2521]">+1 (268) 778-5517</span></p>
                  <p><span className="font-medium text-[#B0202C] uppercase tracking-wide text-[10px] block">Email</span><span className="text-[#2B2521]">gezelgeorges@gmail.com</span></p>
                  <p><span className="font-medium text-[#B0202C] uppercase tracking-wide text-[10px] block">Location</span><span className="text-[#2B2521]">St. John&apos;s, Antigua and Barbuda</span></p>
                  <p><span className="font-medium text-[#B0202C] uppercase tracking-wide text-[10px] block">Freelance</span><span className="text-[#2B2521]">Available</span></p>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:w-2/3 flex flex-col gap-6">
                <h3 className={`${bodoni.className} italic text-4xl text-[#2B2521]`}>About Me</h3>
                <p className="text-[#4A4238] leading-relaxed text-lg">
                  Hello! I&apos;m <span className="text-[#2B2521] font-semibold">Giselle Georges</span>, a Software Engineer with hands-on experience building and deploying production-grade web and mobile systems.
                </p>
                <p className="text-[#4A4238] leading-relaxed text-lg">
                  Experienced in <span className="text-[#B0202C] font-medium">Next.js, Node.js, Flutter, TypeScript, MongoDB, and AI/ML</span>, I&apos;ve shipped a live HR recruitment &amp; customer-feedback platform and a live retail ecosystem with Odoo ERP sync, led freelance &amp; academic projects, contributed to open-source, and delivered high-impact digital solutions. Passionate about innovation and creative UI/UX.
                </p>

                {/* Quick Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {[
                    { title: "Experience", value: "5+ Years" },
                    { title: "Languages", value: "Arabic (Native), English" },
                    { title: "Nationality", value: "Antiguan and Barbudan" },
                    { title: "Freelance", value: "Available For Projects" },
                  ].map((card, index) => (
                    <div
                      key={index}
                      className="border border-[#B08D57]/30 p-5 flex flex-col items-center text-center transition-colors duration-300 hover:border-[#B0202C]/50"
                    >
                      <p className="text-[10px] uppercase tracking-[0.25em] text-[#8A7E6E]">{card.title}</p>
                      <p className="text-[#2B2521] font-medium mt-1">{card.value}</p>
                    </div>
                  ))}
                </div>

                {/* Highlights Timeline */}
                <div className="mt-6">
                  <h4 className={`${bodoni.className} italic text-xl text-[#2B2521] mb-4`}>Highlights</h4>
                  <ul className="relative border-l border-[#B08D57]/40 ml-4 space-y-4 text-[#4A4238] text-sm">
                    {[
                      "Built and shipped a live HR recruitment & customer-feedback platform (web, dashboard, mobile with QR-based restaurant surveys)",
                      "Sole developer of a live retail ecosystem — e-commerce, POS, and admin dashboard synced with Odoo ERP for 500+ products",
                      "Built advanced web & mobile apps with React, Next.js, Flutter, and AI/ML integrations",
                      "Designed intuitive UI/UX with Figma and Tailwind CSS, and contributed to open-source projects",
                    ].map((text, index) => (
                      <li
                        key={index}
                        className="ml-4 relative leading-relaxed transition-transform duration-500 hover:translate-x-1"
                      >
                        <span className="absolute -left-[21px] top-1.5 w-1.5 h-1.5 rounded-full bg-[#B0202C]" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}