/* eslint-disable react/jsx-no-undef */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect, JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Code, GraduationCap, UserCircle, Smartphone } from "lucide-react";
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

// Particle Component
const Particle = ({ x, y, size, color }: { x: number; y: number; size: number; color: string }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, backgroundColor: color }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.6, x, y }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1.5 }}
  />
);

// Tabs Definition
type TabType = {
  id: string;
  label: string;
  icon: any;
  bg: string;
  content: ExperienceItem[] | EducationItem[] | AboutMeItem | SkillItem[];
};

const tabs: TabType[] = [
  {
    id: "experience",
    label: "Experience",
    icon: Briefcase,
    bg: "from-blue-900/70 via-blue-800 to-black",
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
    bg: "from-purple-900/70 via-purple-800 to-black",
    content: [
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "Node.js", icon: <SiNodedotjs className="text-green-400" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "SQL Server", icon: <SiHtml5 className="text-blue-400" /> },
      { name: "Redis", icon: <SiRedis className="text-red-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
      { name: "React.js", icon: <SiReact className="text-cyan-400" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-blue-400" /> },
      { name: "Flutter", icon: <SiFlutter className="text-blue-500" /> },
      { name: "Dart", icon: <SiDart className="text-blue-600" /> },
      { name: "Flutter State (GetX, BLoC)", icon: <SiFlutter className="text-blue-400" /> },
      { name: "React Native", icon: <Smartphone className="text-cyan-300" /> },
      { name: "AWS", icon: <SiAwsamplify className="text-orange-400" /> },
      { name: "Vercel", icon: <SiVercel className="text-white" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-400" /> },
      { name: "Redux / Zustand / React Query", icon: <SiRedux className="text-purple-500" /> },
      { name: "Odoo ERP API", icon: <SiOdoo className="text-purple-400" /> },
      { name: "Stripe / Payments", icon: <SiStripe className="text-indigo-400" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-400" /> },
      { name: "UI/UX Design", icon: <SiFigma className="text-yellow-400" /> },
      { name: "Git & GitHub", icon: <SiGithub className="text-white" /> }
    ]
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    bg: "from-green-900/70 via-green-800 to-black",
    content: [
      { degree: "B.Sc. in Information Engineering", year: "2020 – 2025", school: "Al-Hawash Private University", icon: "🎓" },
      { degree: "AI & Machine Learning Essentials", year: "2023", school: "Coursera", icon: "🤖" },
      { degree: "Flutter Mobile Development Bootcamp", year: "2024", school: "Darrebni", icon: "📱" },
      { degree: "Cloud DevOps & Deployment", year: "2024", school: "Udemy", icon: "☁️" },
      { degree: "UI/UX Design Fundamentals", year: "2025", school: "Workshops", icon: "🎨" }
    ]
  },
  { id: "aboutme",
     label: "About Me",
      icon: UserCircle, 
      bg: "from-yellow-900/70 via-yellow-800 to-black", 
      content: {
         title: "Hello! 👋",
          desc: "I am a Software Engineer with hands-on experience building and deploying production-grade web and mobile systems, including a live HR recruitment & customer-feedback platform and a live retail ecosystem with Odoo ERP sync. Skilled in Next.js, Node.js, Flutter, TypeScript, and MongoDB, I create scalable, performant, and user-friendly digital solutions." } }
  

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
    const seeds = Array.from({ length: 40 }).map(() => ({
      baseX: Math.random() * 1600 - 800,
      baseY: Math.random() * 900 - 450,
      size: Math.random() * 7 + 3,
      opacity: Math.random() * 0.5,
    }));
    setParticleSeeds(seeds);
  }, []);

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <section className="relative min-h-screen  pt-32 px-6 lg:px-16 py-20 text-white overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 -z-20 bg-gradient-to-br"
        style={{ background: `radial-gradient(circle at ${mousePos.x / 20}px ${mousePos.y / 20}px, rgba(0,255,255,0.15), transparent)` }}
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
          color={`rgba(255,255,255,${p.opacity})`}
        />
      ))}

      <h2 className="text-5xl lg:text-6xl font-extrabold mb-12 text-center tracking-wide font-unbounded">Why hire me?</h2>

      {/* Tabs Navigation */}
      <div className="flex justify-center gap-6 border-b border-white/10 pb-4 mb-12 overflow-x-auto relative z-10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-6 py-3 font-bold rounded-xl transition-all duration-300 ${
                isActive ? "bg-white/10 text-white shadow-lg" : "text-gray-400 hover:text-white"
              }`}
            >
              <motion.div
                animate={{ scale: isActive ? 1.3 : 1, rotate: isActive ? 360 : 0 }}
                transition={{ duration: 0.6 }}
              >
                <Icon size={20} />
              </motion.div>
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-[3px] bg-white rounded-full"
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
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -60, scale: 0.9 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          {/* Experience */}
          {activeTab === "experience" && (
            <div className="grid lg:grid-cols-3 gap-10">
              {(activeTabData.content as ExperienceItem[]).map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:shadow-[0_0_45px_rgba(0,255,255,0.5)] hover:scale-105 cursor-pointer"
                  whileHover={{ rotateX: 6, rotateY: 6 }}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.2, type: "spring", stiffness: 70 }}
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <span className="text-blue-400 font-semibold">{item.year}</span>
                  <h3 className="text-2xl font-extrabold text-white mt-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm font-medium mt-1">{item.org}</p>
                  <p className="text-gray-300 mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Skills */}
          {activeTab === "skills" && (
            <div className="grid lg:grid-cols-3 gap-8">
              {(activeTabData.content as SkillItem[]).map((skill, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center justify-center p-6 bg-white/5 backdrop-blur-3xl rounded-2xl shadow-2xl hover:shadow-[0_0_40px_rgba(255,0,255,0.5)] hover:scale-105 cursor-pointer"
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 80 }}
                >
                  <div className="text-4xl mb-2">{skill.icon}</div>
                  <span className="text-white font-bold">{skill.name}</span>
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
                  className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:shadow-[0_0_40px_rgba(0,255,0,0.5)] hover:scale-105 cursor-pointer"
                  whileHover={{ rotateX: 5, rotateY: -5 }}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.2, type: "spring", stiffness: 70 }}
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <span className="text-green-400 font-semibold">{item.year}</span>
                  <h3 className="text-xl font-extrabold text-white mt-2">{item.degree}</h3>
                  <p className="text-gray-300 mt-1">{item.school}</p>
                </motion.div>
              ))}
            </div>
          )}

         
{activeTab === "aboutme" && (
  <div className="relative bg-black rounded-3xl p-12 max-w-6xl mx-auto shadow-[0_0_60px_rgba(0,0,0,0.8)] flex flex-col lg:flex-row gap-12 overflow-hidden">
    {/* Sidebar */}
    <div className="lg:w-1/3 flex flex-col items-center text-center">
     <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-[#D4AF37] mb-6 shadow-xl transform transition-transform duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(212,175,55,0.8)]">
  <Image
    src={(activeTabData.content as any).photo || "/photo_2025-10-02_16-11-03.jpg"}
    alt="Giselle Georges"
    fill
    className="object-cover"
    sizes="176px"
  />
</div>
      <h3 className="text-3xl font-extrabold text-[#FDF6E3] mb-2">Giselle Georges</h3>
      <p className="text-gray-400 font-medium mb-4 text-center">Software Engineer | Full-Stack & Mobile Developer</p>

      <div className="mt-6 space-y-3 w-full px-4 text-left text-gray-300">
        <p><span className="font-semibold text-[#D4AF37]">Phone:</span> +1 (268) 778-5517</p>
        <p><span className="font-semibold text-[#D4AF37]">Email:</span> gezelgeorges@gmail.com</p>
        <p><span className="font-semibold text-[#D4AF37]">Location:</span> St. John&apos;s, Antigua and Barbuda</p>
        <p><span className="font-semibold text-[#D4AF37]">Freelance:</span> Available</p>
      </div>
    </div>

    {/* Main Content */}
    <div className="lg:w-2/3 flex flex-col gap-6">
      <h3 className="text-4xl font-extrabold text-[#FDF6E3]">About Me</h3>
      <p className="text-gray-300 leading-relaxed text-lg">
        Hello! I’m <span className="text-[#FDF6E3] font-semibold">Giselle Georges</span>, a Software Engineer with hands-on experience building and deploying production-grade web and mobile systems.
      </p>
      <p className="text-gray-300 leading-relaxed text-lg">
        Experienced in <span className="text-[#D4AF37] font-medium">Next.js, Node.js, Flutter, TypeScript, MongoDB, and AI/ML</span>, I&apos;ve shipped a live HR recruitment & customer-feedback platform and a live retail ecosystem with Odoo ERP sync, led freelance & academic projects, contributed to open-source, and delivered high-impact digital solutions. Passionate about <span className="text-[#FF69B4] font-semibold">innovation</span> and <span className="text-[#FF7F50] font-semibold">creative UI/UX</span>.
      </p>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 text-white">
        {[
          { title: "Experience", value: "5+ Years", color: "rgba(212,175,55,0.7)" },
          { title: "Languages", value: "Arabic (Native), English", color: "rgba(255,127,80,0.7)" },
          { title: "Nationality", value: "Antiguan and Barbudan", color: "rgba(212,175,55,0.7)" },
          { title: "Freelance", value: "Available For Projects", color: "rgba(255,105,180,0.7)" },
        ].map((card, index) => (
          <div
            key={index}
            className="bg-[#1C1C1C]/90 p-5 rounded-xl shadow-lg flex flex-col items-center transform transition-all duration-500 hover:scale-105"
            style={{
              boxShadow: `0 0 40px ${card.color}`,
            }}
          >
            <p className="font-semibold text-lg">{card.title}</p>
            <p>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Highlights Timeline */}
      <div className="mt-8">
        <h4 className="text-xl font-bold text-[#FDF6E3] mb-3">Highlights</h4>
        <ul className="relative border-l-2 border-[#D4AF37]/50 ml-4 space-y-4 text-gray-300">
          {[
            { text: "Built and shipped a live HR recruitment & customer-feedback platform (web, dashboard, mobile with QR-based restaurant surveys)", color: "#D4AF37" },
            { text: "Sole developer of a live retail ecosystem — e-commerce, POS, and admin dashboard synced with Odoo ERP for 500+ products", color: "#FF7F50" },
            { text: "Built advanced web & mobile apps with React, Next.js, Flutter, and AI/ML integrations", color: "#FF69B4" },
            { text: "Designed intuitive UI/UX with Figma and Tailwind CSS, and contributed to open-source projects", color: "#00CFFF" },
          ].map((item, index) => (
            <li
              key={index}
              className="ml-4 relative transform transition-transform duration-500 hover:translate-x-2"
            >
              <span
                className="absolute -left-6 top-0 w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></span>
              {item.text}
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