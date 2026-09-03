"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bodoni_Moda } from "next/font/google";
import {
  Code2,
  Palette,
  Shapes,
  Smartphone,
  Cloud,
  Rocket,
  Sparkles,
  Database,
} from "lucide-react";
import { SiWordpress } from "react-icons/si";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-bodoni",
});

const ServicesData = [
  {
    id: "1",
    title: "Web Development",
    desc: "Responsive, high-performance sites built with React, Next.js, and modern web tooling.",
    icon: Code2,
    stack: ["React", "Next.js", "TypeScript","JavaScript", "Tailwind CSS","etc."],
  },
  {
    id: "2",
    title: "UI/UX Design",
    desc: "Intuitive interfaces and smooth user flows, designed for clarity and engagement.",
    icon: Palette,
    stack: ["Figma", "Adobe XD"],
  },
  {
    id: "3",
    title: "Logo Design",
    desc: "Distinctive, memorable marks that hold up across digital and print.",
    icon: Shapes,
    stack: ["Illustrator", "Branding","Photoshop"],
  },
  {
    id: "4",
    title: "Mobile Application",
    desc: "High-quality iOS and Android apps with smooth performance and native feel.",
    icon: Smartphone,
    stack: ["Flutter", "React Native"],
  },
  {
    id: "5",
    title: "Cloud & Backend",
    desc: "Robust backend systems and cloud integrations for reliable data and infrastructure.",
    icon: Cloud,
    stack: ["Node.js", "MongoDB", "AWS","Firebase","MySQL",,"etc."],
  },
  {
    id: "6",
    title: "Deployment & Hosting",
    desc: "Shipping and hosting your app on the right platform, configured properly from day one.",
    icon: Rocket,
    stack: ["Vercel", "Railway", "GoDaddy","AWS","etc."],
  },
  {
    id: "7",
    title: "Animation & Interactive Design",
    desc: "Interactive, animated experiences that make interfaces feel alive.",
    icon: Sparkles,
    stack: ["Framer Motion", "GSAP","Three.js","3d modeling","etc."],
  },
  {
    id: "8",
    title: "Odoo Development",
    desc: "Custom Odoo modules, workflows, and integrations tailored to how your business runs.",
    icon: Database,
    stack: ["Odoo ERP", "XML-RPC","etc."],
  },
  {
    id: "9",
    title: "WordPress Development",
    desc: "Custom themes, plugins, and full site builds on WordPress.",
    icon: SiWordpress,
  stack: ["WordPress", "WooCommerce","PHP","HTML","CSS","JavaScript","Google Analytics","Elementor","Yoast SEO","etc."],
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof ServicesData)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, active: true });
  };

  const handleLeave = () => setSpot((s) => ({ ...s, active: false }));

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 70 }}
      className="group relative bg-[#F1ECE2]/40 border border-[#B08D57]/25 p-7 overflow-hidden transition-colors duration-300 hover:border-[#B0202C]/50"
    >
      {/* Cursor-tracking gold/burgundy spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(176,141,87,0.16), transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(220px circle at ${spot.x}% ${spot.y}%, rgba(176,32,44,0.12), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div
          className="
            w-12 h-12 flex items-center justify-center mb-6 rounded-full
            border border-[#B08D57]/40 bg-[#B08D57]/10 text-[#B0202C]
            group-hover:bg-[#B0202C]/10 group-hover:border-[#B0202C]/40
            transition-all duration-300
          "
        >
          <Icon size={20} strokeWidth={1.75} />
        </div>

        <h3
          className={`${bodoni.className} italic text-2xl text-[#2B2521] mb-2 group-hover:text-[#B0202C] transition-colors duration-300`}
        >
          {service.title}
        </h3>

        <p className="text-sm text-[#4A4238] leading-relaxed mb-5">
          {service.desc}
        </p>

        <div className="flex flex-wrap gap-2">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] tracking-wide px-2.5 py-1 rounded-full bg-white/40 text-[#4A4238] border border-[#B08D57]/25"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="relative px-6 lg:px-16 py-24 bg-[#FAF7F2] overflow-hidden">
      <div className="relative z-10 text-center mb-16">
        <span className="text-[11px] font-medium tracking-[0.4em] text-[#8A7E6E] uppercase">
          What I Do
        </span>
        <h2
          className={`${bodoni.className} italic mt-4 text-5xl lg:text-6xl font-medium text-[#2B2521] leading-[1.05]`}
        >
          Services
        </h2>
        <div className="w-16 h-[1.5px] bg-[#B0202C] mx-auto mt-6" />
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {ServicesData.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}