/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect, JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Code, GraduationCap, UserCircle } from "lucide-react";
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
  SiGithub
} from "react-icons/si";

// Interfaces
interface ExperienceItem {
  year: string;
  title: string;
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
        year: "2020-2021",
        title: "Full-Stack Web Development Bootcamp",
        desc: "Mastered HTML, CSS, JavaScript, React, Node.js, and database integration while building real-world projects. Also designed UI/UX elements for interactive user interfaces.",
        icon: "📚"
      },
      {
        year: "2021-2022",
        title: "Front-End Developer Internship",
        desc: "Designed and implemented interactive UIs for high-traffic web applications, improving user experience and performance. Collaborated on UI/UX enhancements for enterprise clients.",
        icon: "💻"
      },
      {
        year: "2022-2023",
        title: "Freelance Full-Stack & E-commerce Projects",
        desc: "Led development of large-scale web platforms, integrating REST APIs, cloud services, and responsive design. Crafted modern UI/UX designs for e-commerce and enterprise platforms.",
        icon: "🌐"
      },
      {
        year: "2023-2024",
        title: "Flutter & AI/ML Mobile Applications",
        desc: "Developed advanced mobile applications using Flutter with AI/ML features, including predictive analytics and intelligent automation. Designed intuitive UI/UX for enhanced usability.",
        icon: "🤖"
      },
      {
        year: "2024-2025",
        title: "Graduation & Open-Source Contributions",
        desc: "Published open-source projects, optimized large-scale codebases, and showcased portfolio demonstrating cutting-edge technologies and polished UI/UX designs.",
        icon: "🎓"
      },
      {
        year: "2025",
        title: "Private Tutoring & Academic Projects",
        desc: "Provided private lessons in computer science and web development for multiple students. Designed and delivered interactive PowerPoint projects and presentations, enhancing learning outcomes and demonstrating technical concepts effectively.",
        icon: "📖"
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
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "AWS", icon: <SiAwsamplify className="text-orange-400" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "React.js", icon: <SiReact className="text-cyan-400" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-blue-400" /> },
      { name: "Flutter", icon: <SiFlutter className="text-blue-500" /> },
      { name: "Dart", icon: <SiDart className="text-blue-600" /> },
      { name: "Flutter State Management (Get, BLoC)", icon: <SiFlutter className="text-blue-400" /> },
      { name: "SQL Server", icon: <SiHtml5 className="text-blue-400" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-400" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> },
      { name: "Redis", icon: <SiRedis className="text-red-400" /> },
      { name: "Redux / Zustand / React Query", icon: <SiRedux className="text-purple-500" /> },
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
      { degree: "Information Technology", year: "2020-2025", school: "AL Hawash Private University", icon: "🎓" },
      { degree: "Flutter Mobile Development Bootcamp", year: "2022", school: "Online (Darrebni)", icon: "📱" },
      { degree: "AI & Machine Learning Essentials", year: "2023", school: "Coursera / Online", icon: "🤖" },
      { degree: "Cloud DevOps & Deployment", year: "2024", school: "Udemy / Online", icon: "☁️" },
      { degree: "UI/UX Design Fundamentals", year: "2025", school: "Workshops + Self-learning", icon: "🎨" },
      { degree: "English Language Course (Intermediate - Advanced)", year: "2024 - 2025", school: "Online Institute", icon: "🌍" }
    ]
  },
  { id: "aboutme",
     label: "About Me",
      icon: UserCircle, 
      bg: "from-yellow-900/70 via-yellow-800 to-black", 
      content: {
         title: "Hello! 👋",
          desc: "I am a Full-Stack Developer and UI/UX enthusiast with extensive experience in building large-scale web and mobile applications. Skilled in Next.js, Node.js, Flutter, and AI/ML integrations, I create scalable, performant, and user-friendly digital solutions. I have led freelance and academic projects, designed intuitive UI/UX experiences, contributed to open-source, and provided private tutoring to aspiring developers. Passionate about innovative technologies, clean code, and delivering high-impact digital products." } }
  

];

export default function UltraTabsProPlus() {
  const [activeTab, setActiveTab] = useState("experience");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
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
      {[...Array(40)].map((_, i) => (
        <Particle
          key={i}
          x={Math.random() * 1600 - 800 + mousePos.x / 15}
          y={Math.random() * 900 - 450 + mousePos.y / 15}
          size={Math.random() * 7 + 3}
          color={`rgba(255,255,255,${Math.random() * 0.5})`}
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
      <div className="w-44 h-44 rounded-full overflow-hidden border-2 border-[#D4AF37] mb-6 shadow-xl transform transition-transform duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(212,175,55,0.8)]">
        <img
          src={(activeTabData.content as any).photo || "/photo_2025-10-02_16-11-03.jpg"}
          alt="Giselle Georges"
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-3xl font-extrabold text-[#FDF6E3] mb-2">Giselle Georges</h3>
      <p className="text-gray-400 font-medium mb-4 text-center">Full-Stack Developer & UI/UX Enthusiast & Mobile App</p>

      <div className="mt-6 space-y-3 w-full px-4 text-left text-gray-300">
        <p><span className="font-semibold text-[#D4AF37]">Phone:</span> +1(268)7785517</p>
        <p><span className="font-semibold text-[#D4AF37]">Email:</span> gezelgeorges@example.com</p>
        <p><span className="font-semibold text-[#D4AF37]">Freelance:</span> Available</p>
      </div>
    </div>

    {/* Main Content */}
    <div className="lg:w-2/3 flex flex-col gap-6">
      <h3 className="text-4xl font-extrabold text-[#FDF6E3]">About Me</h3>
      <p className="text-gray-300 leading-relaxed text-lg">
        Hello! I’m <span className="text-[#FDF6E3] font-semibold">Giselle Georges</span>, a passionate Full-Stack Developer and UI/UX designer. I craft modern, scalable web and mobile applications with clean code and intuitive interfaces.
      </p>
      <p className="text-gray-300 leading-relaxed text-lg">
        Experienced in <span className="text-[#D4AF37] font-medium">Next.js, Node.js, Flutter, AI/ML</span>, I’ve led freelance & academic projects, contributed to open-source, and delivered high-impact digital solutions. Passionate about <span className="text-[#FF69B4] font-semibold">innovation</span> and <span className="text-[#FF7F50] font-semibold">creative UI/UX</span>.
      </p>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 text-white">
        {[
          { title: "Experience", value: "1 Years", color: "rgba(212,175,55,0.7)" },
          { title: "Languages", value: "English, Arabic", color: "rgba(255,127,80,0.7)" },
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
            { text: "Built advanced web & mobile apps with React, Next.js, Flutter", color: "#D4AF37" },
            { text: "Contributed to open-source projects & academic collaborations", color: "#FF7F50" },
            { text: "Designed intuitive UI/UX with Figma and Tailwind CSS", color: "#FF69B4" },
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
