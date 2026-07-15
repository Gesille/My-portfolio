"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import profilePic from "@/public/me.jpg";
import Link from "next/link";
import { CountUp } from "countup.js";

const stats = [
  { value: 2, suffix: "+", label: "Years of Experience", icon: "ri-user-fill" },
  { value: 12, suffix: "", label: "Projects Completed", icon: "ri-briefcase-fill" },
  { value: 35, suffix: "+", label: "Technologies Mastered", icon: "ri-code-s-slash-line" },
  { value: 450, suffix: "+", label: "Code Commits", icon: "ri-rocket-line" },
];

const socials = [
  { href: "https://github.com/Gesille", icon: "ri-github-fill", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/giselle-georges-1b7331224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    icon: "ri-linkedin-fill",
    label: "LinkedIn",
  },
  { href: "https://www.instagram.com/neocraftedtech", icon: "ri-instagram-line", label: "Instagram" },
];

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind",
  "Flutter",
  "Firebase",
  "PostgreSQL",
  "Figma",
  "GraphQL",
  "Odoo",
  "WordPress",
  "HTML",
  "CSS","JavaScript","MongoDB"
];

export default function Header() {
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statsWrapRef = useRef<HTMLDivElement>(null);
  const hasCountedRef = useRef(false);

  // Trigger the counters only once, when the stats grid actually scrolls into view
  useEffect(() => {
    const wrap = statsWrapRef.current;
    if (!wrap) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasCountedRef.current) {
          hasCountedRef.current = true;
          countRefs.current.forEach((el, index) => {
            if (!el) return;
            const countUp = new CountUp(el, stats[index].value, {
              duration: 2.2,
              separator: ",",
              suffix: stats[index].suffix,
            });
            if (!countUp.error) countUp.start();
            else console.error(countUp.error);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  // Cursor-reactive spotlight across the whole hero
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const spotlight = spotlightRef.current;
    if (!hero || !spotlight) return;
    const handleMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spotlight.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(168,85,247,0.14), transparent 70%)`;
    };
    hero.addEventListener("mousemove", handleMove);
    return () => hero.removeEventListener("mousemove", handleMove);
  }, []);

  // 3D tilt on the photo frame
  const frameRef = useRef<HTMLDivElement>(null);
  const frameInnerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const frame = frameRef.current;
    const inner = frameInnerRef.current;
    if (!frame || !inner) return;

    const handleMove = (e: MouseEvent) => {
      const rect = frame.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `perspective(900px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg) scale3d(1.03,1.03,1.03)`;
    };
    const handleLeave = () => {
      inner.style.transform = `perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)`;
    };

    frame.addEventListener("mousemove", handleMove);
    frame.addEventListener("mouseleave", handleLeave);
    return () => {
      frame.removeEventListener("mousemove", handleMove);
      frame.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Magnetic CTA button
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const handleMove = (e: MouseEvent) => {
      const rect = cta.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      cta.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    };
    const handleLeave = () => {
      cta.style.transform = `translate(0px, 0px)`;
    };
    cta.addEventListener("mousemove", handleMove);
    cta.addEventListener("mouseleave", handleLeave);
    return () => {
      cta.removeEventListener("mousemove", handleMove);
      cta.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <header
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0f] pt-[80px]"
    >
      {/* Cursor spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 z-0 pointer-events-none transition-[background] duration-75" />

      {/* Ambient background blobs, brand-consistent */}
      <div className="absolute -top-40 -left-40 w-[550px] h-[550px] bg-gradient-to-tr from-[var(--primary-color)] via-pink-500 to-orange-400 opacity-[0.12] rounded-full blur-3xl animate-blob-slow -z-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-pink-500 via-[var(--primary-color)] to-purple-600 opacity-[0.08] rounded-full blur-3xl animate-blob-slow -z-20" />

      <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-20 w-full max-w-6xl z-10 px-6 lg:px-8">
        {/* Text Section */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--primary-color)] uppercase mb-4 animate-fade-in-left">
            Web Developer &middot; Mobile Applications
          </p>

          <h1 className="text-5xl lg:text-7xl font-unbounded font-bold text-white mb-5 leading-[1.05] animate-fade-in-left delay-100">
            Hi, I&apos;m Eng.{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary-color)] via-pink-500 to-orange-400 bg-[length:200%_auto] animate-gradient-shift">
              Giselle
            </span>
          </h1>

          <p className="text-white/70 text-lg lg:text-xl mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in-left delay-200">
            I craft{" "}
            <span className="text-[var(--primary-color)] font-semibold">
              elegant digital experiences
            </span>{" "}
            and build with{" "}
            <span className="text-white font-semibold">
              a wide range of modern languages and tools
            </span>
            .
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-5 animate-fade-in-left delay-300">
            <Link
              ref={ctaRef}
              href="/cv/Giselle_Georges_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--primary-color)] to-pink-500 px-8 py-3.5 text-base text-white font-semibold rounded-full shadow-lg shadow-[var(--primary-color)]/20 hover:shadow-[var(--primary-color)]/50 transition-shadow duration-300 will-change-transform"
            >
              <i className="bi bi-download" />
              Download CV
            </Link>

            <div className="flex items-center gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="group relative w-12 h-12 flex justify-center items-center rounded-full bg-white/5 border border-white/10 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-transparent overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[var(--primary-color)] to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <i className={`${item.icon} relative z-10 text-white text-xl`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Image Section — 3D tilt frame */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div ref={frameRef} className="relative w-72 h-72 lg:w-96 lg:h-96 [perspective:900px]">
            {/* orbiting accent dots for ambient motion */}
            <span className="absolute -top-3 -right-3 w-4 h-4 rounded-full bg-[var(--primary-color)] animate-orbit-slow" />
            <span className="absolute -bottom-4 -left-2 w-3 h-3 rounded-full bg-pink-500 animate-orbit-slow-reverse" />

            <div
              ref={frameInnerRef}
              className="relative w-full h-full transition-transform duration-150 ease-out will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[var(--primary-color)] via-pink-500 to-orange-400 opacity-70 blur-md" />
              <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden border border-white/10">
                <Image
                  src={profilePic}
                  alt="Portrait of Giselle Georges"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite tech marquee — constant ambient motion between hero and stats */}
      <div className="relative w-full max-w-6xl mt-16 z-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 py-3">
          {[...techStack, ...techStack].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="text-sm lg:text-base font-semibold tracking-wide text-white/30 hover:text-[var(--primary-color)] transition-colors whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div
        ref={statsWrapRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mx-auto mt-10 px-6 lg:px-8 z-10"
      >
        {stats.map((item, index) => (
          <div
            key={item.label}
            className="flex flex-col items-center text-center gap-2 py-6 px-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[var(--primary-color)]/50 hover:-translate-y-1 hover:bg-white/[0.05] transition-all duration-300"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--primary-color)]/10 text-[var(--primary-color)] text-xl mb-1">
              <i className={item.icon} />
            </div>
            <span
              ref={(el) => {
                countRefs.current[index] = el;
              }}
              className="text-3xl lg:text-4xl font-bold text-white"
            >
              0
            </span>
            <span className="text-gray-400 text-sm lg:text-base leading-snug">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes blob-slow {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-25px, 15px) scale(1.05);
          }
          66% {
            transform: translate(25px, -15px) scale(0.95);
          }
        }
        .animate-blob-slow {
          animation: blob-slow 14s ease-in-out infinite;
        }

        @keyframes fade-in-left {
          0% {
            opacity: 0;
            transform: translateX(-30px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fade-in-left {
          animation: fade-in-left 0.8s ease-out forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-shift {
          animation: gradient-shift 4s ease-in-out infinite;
        }

        @keyframes orbit-slow {
          0% {
            transform: rotate(0deg) translateX(10px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(10px) rotate(-360deg);
          }
        }
        .animate-orbit-slow {
          animation: orbit-slow 6s linear infinite;
        }
        .animate-orbit-slow-reverse {
          animation: orbit-slow 8s linear infinite reverse;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 22s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </header>
  );
}