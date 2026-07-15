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
      className={`fixed top-0 left-0 w-full z-[99999] border-b transition-all duration-300
      ${
        isScrolled || isMenuOpen
          ? "bg-[#0a0a0f]/80 backdrop-blur-md border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent border-transparent"
      }`}
    >
      <div
        className={`flex justify-between items-center px-[8%] lg:px-[16%] transition-all duration-300 ${
          isScrolled ? "py-3" : "py-4 lg:py-5"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="group text-4xl lg:text-5xl font-bold font-unbounded text-white tracking-wide"
          onClick={() => setIsMenuOpen(false)}
        >
          Gise
          <span className="text-[var(--primary-color)] font-unbounded inline-block transition-transform duration-300 group-hover:rotate-6">
            lle
          </span>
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
                    ? "text-[var(--primary-color)]"
                    : "text-white"
                }
                hover:text-[var(--primary-color)]`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[var(--primary-color)] to-pink-500 transition-all duration-300
                  ${
                    pathname === link.href
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Call to Action */}
          <Link
            href="/Contact"
            className="hidden sm:inline-flex bg-gradient-to-r from-[var(--primary-color)] to-pink-500 px-6 py-2.5 text-base lg:text-lg text-white font-semibold rounded-full
            shadow-lg shadow-[var(--primary-color)]/20 hover:shadow-[var(--primary-color)]/40 transition-all duration-300 hover:scale-105"
          >
            Hire Me
          </Link>

          {/* Mobile menu Button — animated hamburger, no external icon dependency */}
          <button
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-[6px] shrink-0"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span
              className={`block h-[2px] w-6 bg-white rounded-full transition-all duration-300 origin-center
              ${isMenuOpen ? "rotate-45 translate-y-[8px]" : ""}`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded-full transition-all duration-300
              ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded-full transition-all duration-300 origin-center
              ${isMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#0a0a0f]/95 backdrop-blur-md border-t border-white/10 px-[8%] overflow-hidden transition-all duration-500 ease-in-out
        ${isMenuOpen ? "max-h-[28rem] py-6 opacity-100" : "max-h-0 py-0 opacity-0"}`}
      >
        <ul className="space-y-1">
          {navLinks.map((link, i) => (
            <li
              key={link.name}
              className="border-b border-white/5 last:border-none transition-all duration-300"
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
                    ? "text-[var(--primary-color)]"
                    : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
                {pathname === link.href && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary-color)]" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/Contact"
          className="mt-6 flex items-center justify-center bg-gradient-to-r from-[var(--primary-color)] to-pink-500 px-6 py-3 text-base text-white font-semibold rounded-full shadow-lg shadow-[var(--primary-color)]/20"
          onClick={() => setIsMenuOpen(false)}
        >
          Hire Me
        </Link>
      </div>
    </nav>
  );
}