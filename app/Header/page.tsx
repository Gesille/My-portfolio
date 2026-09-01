"use client";
import React, { useEffect, useRef, useState } from "react";
import { Bodoni_Moda } from "next/font/google";
import Image from "next/image";
import profilePic from "@/public/me.jpeg";
import Link from "next/link";
import { CountUp } from "countup.js";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-bodoni",
});

const stats = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "", label: "Projects Shipped" },
  { value: 35, suffix: "+", label: "Technologies" },
  { value: 450, suffix: "+", label: "Commits" },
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
  "React", "Next.js", "TypeScript", "Node.js", "Tailwind", "Flutter",
  "Firebase", "PostgreSQL", "Figma", "GraphQL", "Odoo", "WordPress",
  "HTML", "CSS", "JavaScript", "MongoDB",
];

/** Splits a word into per-letter spans so each one can fade/rise in on its
 *  own delay — the "magazine cover" reveal. Spaces are preserved as-is. */
function StaggeredWord({
  word,
  startDelay = 0,
  className = "",
}: {
  word: string;
  startDelay?: number;
  className?: string;
}) {
  return (
    <span className={`inline-block ${className}`} aria-label={word}>
      {word.split("").map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block animate-letter-in"
          style={{ animationDelay: `${startDelay + i * 0.045}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

/** A small hand-drawn-feeling flourish (fleur / laurel sprig) that draws
 *  itself in with an animated stroke, then holds a soft gold glow. Reads as
 *  French/Italian editorial ornamentation rather than a flat rule line. */
function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 28"
      className={`flourish-svg ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className="flourish-path"
        d="M2 14 H70 M150 14 H218
           M70 14c8-10 20-10 28 0
           M98 14c8 10 20 10 28 0
           M110 14c0-6 4-10 10-10s10 4 10 10-4 10-10 10-10-4-10-10Z"
        stroke="#B0202C"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle className="flourish-dot" cx="110" cy="14" r="2.2" fill="#B08D57" />
    </svg>
  );
}

export default function Header() {
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statsWrapRef = useRef<HTMLDivElement>(null);
  const hasCountedRef = useRef(false);

  // --- 3D tilt for the portrait -------------------------------------------------
  const tiltFrameRef = useRef<HTMLDivElement>(null);
  const tiltPanelRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !tiltPanelRef.current) return;
    const panel = tiltPanelRef.current;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = panel.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0 -> 1
      const py = (e.clientY - rect.top) / rect.height; // 0 -> 1
      const MAX_DEG = 9;
      const ry = (px - 0.5) * 2 * MAX_DEG; // rotateY follows horizontal
      const rx = -(py - 0.5) * 2 * MAX_DEG; // rotateX follows vertical
      setTilt({ rx, ry, mx: px * 100, my: py * 100 });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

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

  return (
    <header className="relative w-full bg-[#FAF7F2]">
      {/* Split hero: framed portrait left, content right — nothing full-bleed,
          so the photo is never force-cropped by text sitting on top of it */}
      <div className="w-full min-h-screen flex flex-col lg:flex-row px-6 sm:px-10 lg:px-16 pt-24 lg:pt-28">
        {/* Photo panel — now with a subtle cursor-driven 3D tilt */}
        <div
          ref={tiltPanelRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full lg:w-1/2 h-[60vh] lg:h-auto flex items-center justify-center bg-[#F1ECE2] px-8 py-10 lg:py-16 animate-fade-up"
          style={{ perspective: "1200px" }}
        >
          <div
            ref={tiltFrameRef}
            className="relative w-full h-full max-w-md tilt-frame"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Thin gold frame, offset behind the photo — now lifted forward
                in 3D space so it visibly separates from the photo on tilt */}
            <div
              className="absolute -inset-3 border border-[#B08D57]/50"
              style={{ transform: "translateZ(18px)" }}
            />
            <div
              className="relative w-full h-full overflow-hidden"
              style={{ transform: "translateZ(0px)" }}
            >
              {/*
                object-position "x% y%" — tune the y value if the crop
                isn't right for your photo:
                  - lower (e.g. "center 8%")  = frame pulls UP, more headroom
                  - higher (e.g. "center 30%") = frame pushes DOWN
                Because this panel has a fixed aspect ratio instead of
                filling the whole viewport, the crop stays consistent
                at every screen width.
              */}
              <Image
                src={profilePic}
                alt="Portrait of Giselle Georges"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover grayscale contrast-[1.05]"
                style={{ objectPosition: "center 10%" }}
              />
              {/* Gold-foil light sweep that follows the cursor, like light
                  catching a gilded magazine cover */}
              <div
                className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-70"
                style={{
                  background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(176,141,87,0.55), transparent 55%)`,
                }}
              />
            </div>
            {/* Small red corner mark, a common French-editorial motif —
                also lifted forward for depth */}
            <div
              className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#B0202C]"
              style={{ transform: "translateZ(30px)" }}
            />
          </div>
        </div>

        {/* Content panel */}
        <div className="relative w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-0 animate-fade-up">
          <p className="text-[11px] font-medium tracking-[0.4em] text-[#8A7E6E] uppercase mb-6">
           Web Developer &amp; Mobile App Developer
          </p>

          <h1
            className={`${bodoni.className} italic font-medium text-6xl sm:text-7xl lg:text-8xl text-[#2B2521] leading-[0.95] mb-6`}
          >
            <StaggeredWord word="Giselle" startDelay={0.1} />
            <br />
            <StaggeredWord word="Georges" startDelay={0.45} />
          </h1>

          <Flourish className="mb-8 w-40" />

          <p
            className={`${bodoni.className} italic text-[#4A4238] text-lg lg:text-xl mb-10 max-w-md leading-relaxed`}
          >
            I create elegant digital experiences, built with a wide range of languages and modern tools.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/cv/Giselle_Georges_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#2B2521] px-8 py-3 text-xs tracking-[0.2em] uppercase text-[#2B2521] font-medium transition-colors duration-300 hover:bg-[#B0202C] hover:border-[#B0202C] hover:text-[#FAF7F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0202C]"
            >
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
                  className="w-10 h-10 flex justify-center items-center rounded-full border border-[#2B2521]/25 text-[#2B2521] transition-colors duration-300 hover:border-[#B0202C] hover:text-[#B0202C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0202C]"
                >
                  <i className={`${item.icon} text-lg`} />
                </a>
              ))}
            </div>
          </div>

          {/* Scroll cue — sits in the content panel now, dark mark
              travelling down a light track so it's actually visible
              on the ivory background */}
          <div className="mt-16 flex items-center gap-3">
            <div className="relative w-px h-10 overflow-hidden bg-[#2B2521]/15">
              <span className="absolute left-0 top-0 w-full h-3 bg-[#B0202C] animate-scroll-line" />
            </div>
            <span className="text-[10px] tracking-[0.3em] text-[#2B2521]/45 uppercase">
              Scroll
            </span>
          </div>
        </div>
      </div>

      {/* Tech credit line, ivory bar */}
      <div className="relative w-full overflow-hidden border-t border-[#B08D57]/25 bg-[#F1ECE2] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max gap-3 py-5 text-[11px] tracking-[0.25em] uppercase text-[#4A4238]/70">
          {[...techStack, ...techStack].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-3 whitespace-nowrap hover:text-[#B0202C] transition-colors"
            >
              {tech}
              <span className="text-[#B08D57]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats — ivory strip, gold dividers, ink numerals */}
      <div
        ref={statsWrapRef}
        className="grid grid-cols-2 lg:grid-cols-4 w-full divide-x divide-[#B08D57]/25 border-t border-b border-[#B08D57]/25 bg-[#FAF7F2]"
      >
        {stats.map((item, index) => (
          <div key={item.label} className="flex flex-col items-center text-center gap-1 py-10 px-3">
            <span
              ref={(el) => {
                countRefs.current[index] = el;
              }}
              className={`${bodoni.className} italic text-4xl lg:text-5xl text-[#2B2521]`}
            >
              0
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#4A4238]/60">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 28s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Letter-by-letter magazine-cover reveal for the name */
        @keyframes letterIn {
          from { opacity: 0; transform: translateY(60%) rotateX(-40deg); }
          to { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }
        .animate-letter-in {
          animation: letterIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
          transform-origin: bottom center;
        }

        /* The tilt frame gets a gentle spring back to flat when the
           cursor leaves — handled by React inline style + this transition */
        .tilt-frame {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        /* Ornamental flourish: draws itself on load, then a soft glow pulse */
        .flourish-svg {
          overflow: visible;
        }
        .flourish-path {
          stroke-dasharray: 260;
          stroke-dashoffset: 260;
          animation: flourishDraw 1.4s cubic-bezier(0.65, 0, 0.35, 1) 0.6s both;
        }
        .flourish-dot {
          opacity: 0;
          animation: flourishDot 0.5s ease-out 1.9s both,
            flourishPulse 2.4s ease-in-out 2.4s infinite;
        }
        @keyframes flourishDraw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes flourishDot {
          to { opacity: 1; }
        }
        @keyframes flourishPulse {
          0%, 100% { r: 2.2; opacity: 1; }
          50% { r: 3; opacity: 0.6; }
        }

        /* The mark actually travels the length of the track and fades
           at each end, instead of just pulsing opacity in place */
        @keyframes scrollLine {
          0% { transform: translateY(-100%); opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translateY(200%); opacity: 0; }
        }
        .animate-scroll-line {
          animation: scrollLine 1.9s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track,
          .animate-fade-up,
          .animate-scroll-line,
          .animate-letter-in,
          .flourish-path,
          .flourish-dot {
            animation: none !important;
          }
          .animate-letter-in {
            opacity: 1;
            transform: none;
          }
          .flourish-path {
            stroke-dashoffset: 0;
          }
          .flourish-dot {
            opacity: 1;
          }
          .tilt-frame {
            transition: none;
          }
        }
      `}</style>
    </header>
  );
}