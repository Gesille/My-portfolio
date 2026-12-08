"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { wordpressProjects } from "@/data/projects";
import { SiWordpress, SocialIcon } from "./Icons";

/** Splits a word into letters that rise in one after another. */
function StaggeredWord({ word, delay = 0 }: { word: string; delay?: number }) {
  return (
    <span className="inline-block" aria-label={word}>
      {word.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" className="animate-letter" style={{ animationDelay: `${delay + i * 0.045}s` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** Your fleur flourish, drawn in burgundy with a gold centre. */
function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 28" className={`overflow-visible ${className}`} fill="none" aria-hidden="true">
      <path
        className="flourish-path"
        d="M2 14 H70 M150 14 H218 M70 14c8-10 20-10 28 0 M98 14c8 10 20 10 28 0 M110 14c0-6 4-10 10-10s10 4 10 10-4 10-10 10-10-4-10-10Z"
        stroke="#B0202C"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="120" cy="14" r="2.2" fill="#B08D57" />
    </svg>
  );
}

export default function Hero() {
  // Gentle 3D tilt on the portrait (from your original design)
  const panelRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !panelRef.current) return;
    const r = panelRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ ry: (px - 0.5) * 14, rx: -(py - 0.5) * 14, mx: px * 100, my: py * 100 });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <header className="relative overflow-hidden bg-paper">
      <div className="container-x grid min-h-[100svh] items-center gap-12 pt-28 pb-16 lg:grid-cols-2 lg:gap-16 lg:pt-24">
        {/* Portrait panel */}
        <div
          ref={panelRef}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative order-2 flex justify-center bg-paper-2 px-8 py-12 sm:px-12 lg:order-1 lg:py-16"
          style={{ perspective: "1200px" }}
        >
          <div
            className="relative aspect-[4/5] w-full max-w-[380px] transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`, transformStyle: "preserve-3d" }}
          >
            {/* Gold frame lifted in 3D */}
            <div className="absolute -inset-3 border border-gold/50" style={{ transform: "translateZ(18px)" }} />
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width:1024px) 380px, 80vw"
                className="object-cover grayscale contrast-[1.05] transition duration-700 hover:grayscale-0"
                style={{ objectPosition: "center 18%" }}
              />
              {/* gold light that follows the cursor */}
              <div
                className="pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay"
                style={{
                  background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(176,141,87,0.55), transparent 55%)`,
                }}
              />
            </div>
            {/* Burgundy corner mark */}
            <div className="absolute -bottom-3 -right-3 h-6 w-6 bg-accent" style={{ transform: "translateZ(30px)" }} />

            {/* WordPress badge */}
            <div
              className="absolute -left-6 bottom-10 flex items-center gap-3 border border-line bg-card px-4 py-3 shadow-xl shadow-ink/10 sm:-left-12"
              style={{ transform: "translateZ(40px)" }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent">
                <SiWordpress className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{wordpressProjects.length} WordPress sites</span>
                <span className="block text-[11px] text-muted">for businesses in Antigua</span>
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.4em] text-muted">
            Web, Mobile &amp; WordPress Developer
          </p>

          <h1 className="font-serif text-6xl font-medium italic leading-[0.95] text-ink sm:text-7xl lg:text-8xl">
            <StaggeredWord word="Giselle" delay={0.1} />
            <br />
            <StaggeredWord word="Georges" delay={0.45} />
          </h1>

          <Flourish className="mt-7 mb-8 w-40" />

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-body lg:text-[1.35rem]">
            I create elegant, reliable websites and apps — from full-stack platforms to WordPress sites for
            restaurants and businesses across Antigua.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/work" className="btn-primary">
              View my work <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 text-ink transition hover:border-accent hover:text-accent"
              >
                <SocialIcon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
            <span className="ml-3 inline-flex items-center gap-2 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sea" />
              </span>
              Available for projects
            </span>
          </div>

          <div className="mt-14 hidden items-center gap-3 lg:flex">
            <div className="relative h-10 w-px overflow-hidden bg-ink/15">
              <span className="animate-scroll-line absolute left-0 top-0 h-3 w-full bg-accent" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink/45">Scroll</span>
          </div>
        </div>
      </div>
    </header>
  );
}
