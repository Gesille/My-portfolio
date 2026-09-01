"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/Services" },
    { name: "Resume", href: "/Resume" },
    { name: "Work", href: "/Work" },
    { name: "Contact", href: "/Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      // Ivory bg + hairline border at all times now — no more relying on
      // a dark photo behind it for the white text to be readable.
      // Scroll only adds a touch more opacity/blur/shadow, it doesn't
      // flip between "invisible" and "visible" states anymore.
      className={`fixed top-0 left-0 w-full z-[99999] border-b transition-all duration-300
      ${
        isScrolled || isMenuOpen
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-[#B08D57]/25 shadow-sm"
          : "bg-[#FAF7F2]/85 backdrop-blur-sm border-[#B08D57]/15"
      }`}
    >
      <div
        className={`flex justify-between items-center px-[8%] lg:px-[16%] transition-all duration-300 ${
          isScrolled ? "py-3" : "py-4 lg:py-5"
        }`}
      >
        {/* Logo — small gold accent dot added, a quiet nod to the frame
            corner mark in the hero, so the mark repeats across the site */}
        <Link
          href="/"
          className="group flex items-baseline text-4xl lg:text-5xl font-bold font-unbounded text-[#2B2521] tracking-wide"
          onClick={() => setIsMenuOpen(false)}
        >
          Gise
          <span className="text-[#B0202C] font-unbounded inline-block transition-transform duration-300 group-hover:rotate-6">
            lle
          </span>
          <span className="ml-1 mb-2 w-1.5 h-1.5 rounded-full bg-[#B08D57] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>

        {/* Desktop Nav */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative text-base font-semibold tracking-wide transition-colors duration-300 py-1
                ${
                  pathname === link.href
                    ? "text-[#B0202C]"
                    : "text-[#2B2521]/85"
                }
                hover:text-[#B0202C]`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-[#B0202C] transition-all duration-300
                  ${
                    pathname === link.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Call to Action — subtle gold shimmer sweeps across on hover,
              like light catching foil, echoing the hero portrait treatment */}
          <Link
            href="/Contact"
            className="hire-me-cta hidden sm:inline-flex relative overflow-hidden bg-[#B0202C] px-6 py-2.5 text-base lg:text-lg text-[#FAF7F2] font-semibold rounded-full
            shadow-md shadow-[#B0202C]/15 hover:bg-[#8f1a23] transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Hire Me</span>
            <span className="hire-me-shimmer pointer-events-none absolute inset-0" />
          </Link>

          {/* Mobile menu Button — animated hamburger, no external icon dependency */}
          <button
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-[6px] shrink-0"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span
              className={`block h-[2px] w-6 bg-[#2B2521] rounded-full transition-all duration-300 origin-center
              ${isMenuOpen ? "rotate-45 translate-y-[8px]" : ""}`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#2B2521] rounded-full transition-all duration-300
              ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#2B2521] rounded-full transition-all duration-300 origin-center
              ${isMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#FAF7F2]/98 backdrop-blur-md border-t border-[#B08D57]/20 px-[8%] overflow-hidden transition-all duration-500 ease-in-out
        ${isMenuOpen ? "max-h-[28rem] py-6 opacity-100" : "max-h-0 py-0 opacity-0"}`}
      >
        <ul className="space-y-1">
          {navLinks.map((link, i) => (
            <li
              key={link.name}
              className="border-b border-[#2B2521]/10 last:border-none transition-all duration-300"
              style={{
                transitionDelay: isMenuOpen ? `${i * 60}ms` : "0ms",
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? "translateX(0)" : "translateX(-8px)",
              }}
            >
              <Link
                href={link.href}
                className={`flex items-center justify-between py-4 text-lg font-semibold tracking-wide transition-colors
                ${
                  pathname === link.href
                    ? "text-[#B0202C]"
                    : "text-[#2B2521]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
                {pathname === link.href && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B0202C]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/Contact"
          className="mt-6 flex items-center justify-center bg-[#B0202C] px-6 py-3 text-base text-[#FAF7F2] font-semibold rounded-full shadow-md shadow-[#B0202C]/15"
          onClick={() => setIsMenuOpen(false)}
        >
          Hire Me
        </Link>
      </div>

      <style jsx>{`
        .hire-me-shimmer {
          background: linear-gradient(
            115deg,
            transparent 20%,
            rgba(250, 247, 242, 0.35) 45%,
            transparent 70%
          );
          transform: translateX(-120%);
        }
        .hire-me-cta:hover .hire-me-shimmer {
          animation: shimmerSweep 0.9s ease forwards;
        }
        @keyframes shimmerSweep {
          to { transform: translateX(120%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hire-me-cta:hover .hire-me-shimmer {
            animation: none;
          }
        }
      `}</style>
    </nav>
  );
}