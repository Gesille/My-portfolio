"use client";

import { useRef, useState } from "react";

const ServicesData = [
  {
    id: "1",
    title: "Web Development",
    desc: "Responsive, high-performance sites built with React, Next.js, and modern web tooling.",
    icon: "ri-code-s-slash-line",
    stack: ["React", "Next.js", "TypeScript"],
  },
  {
    id: "2",
    title: "UI/UX Design",
    desc: "Intuitive interfaces and smooth user flows, designed for clarity and engagement.",
    icon: "ri-palette-line",
    stack: ["Figma", "Adobe XD"],
  },
  {
    id: "3",
    title: "Logo Design",
    desc: "Distinctive, memorable marks that hold up across digital and print.",
    icon: "ri-shapes-line",
    stack: ["Illustrator", "Branding"],
  },
  {
    id: "4",
    title: "Mobile Application",
    desc: "High-quality iOS and Android apps with smooth performance and native feel.",
    icon: "ri-smartphone-line",
    stack: ["Flutter", "React Native"],
  },
  {
    id: "5",
    title: "Cloud & Backend",
    desc: "Robust backend systems and cloud integrations for reliable data and infrastructure.",
    icon: "ri-cloud-line",
    stack: ["Node.js", "MongoDB", "AWS"],
  },
  {
    id: "6",
    title: "Deployment & Hosting",
    desc: "Shipping and hosting your app on the right platform, configured properly from day one.",
    icon: "ri-rocket-2-line",
    stack: ["Vercel", "Railway", "GoDaddy"],
  },
  {
    id: "7",
    title: "Animation & Interactive Design",
    desc: "Interactive, animated experiences that make interfaces feel alive.",
    icon: "ri-animation-line",
    stack: ["Framer Motion", "GSAP"],
  },
  {
    id: "8",
    title: "Odoo Development",
    desc: "Custom Odoo modules, workflows, and integrations tailored to how your business runs.",
    icon: "ri-database-2-line",
    stack: ["Odoo ERP", "XML-RPC"],
  },
  {
    id: "9",
    title: "WordPress Development",
    desc: "Custom themes, plugins, and full site builds on WordPress.",
    icon: "ri-wordpress-fill",
    stack: ["WordPress", "WooCommerce"],
  },
];

function ServiceCard({ service }: { service: (typeof ServicesData)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;

    setStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`,
    });
    setSpot({ x: px, y: py, active: true });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
    });
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ ...style, transition: "transform 300ms ease-out" }}
      className="group relative rounded-2xl p-7 bg-white/[0.03] border border-white/10 overflow-hidden will-change-transform"
    >
      {/* Cursor-tracking spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(249,115,22,0.18), transparent 70%)`,
        }}
      />
      {/* Glow border on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(220px circle at ${spot.x}% ${spot.y}%, rgba(250,204,21,0.15), transparent 70%)`,
          mixBlendMode: "screen",
        }}
      />

      <div className="relative z-10">
        <div
          className="
            w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6
            bg-gradient-to-br from-orange-500/15 to-yellow-400/15
            text-orange-400 group-hover:text-orange-300
            group-hover:from-orange-500/25 group-hover:to-yellow-400/25
            transition-all duration-300
          "
        >
          <i className={service.icon}></i>
        </div>

        <h3 className="text-lg font-bold mb-2 group-hover:text-orange-400 transition-colors duration-300">
          {service.title}
        </h3>

        <p className="text-sm text-gray-400 leading-relaxed mb-5">
          {service.desc}
        </p>

        <div className="flex flex-wrap gap-2">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="px-[8%] lg:px-[16%] py-24 bg-black text-white">
      <div className="mb-16 max-w-2xl">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-orange-500">
          What I Do
        </span>
        <h2 className="mt-3 text-4xl lg:text-5xl font-unbounded font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-yellow-400">
          Services
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ServicesData.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}