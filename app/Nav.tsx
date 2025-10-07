"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/Services" },
    { name: "Resume", href: "/Resume" },
    { name: "Work", href: "/Work" },
    { name: "Contact", href: "/Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[99999] border-b border-white/10 transition-all duration-300">
      <div className="flex justify-between items-center px-[8%] lg:px-[16%] py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-4xl lg:text-5xl font-bold font-unbounded text-white tracking-wide"
        >
          Gise
          <span className="text-[var(--primary-color)] font-unbounded">
            lle
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-base font-semibold tracking-wide transition-colors duration-300 
                ${
                  pathname === link.href
                    ? "text-[var(--primary-color)]"
                    : "text-white"
                }
                hover:text-[var(--primary-color)]`}
              >
                {link.name}
                {/* underline animation */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--primary-color)] transition-all duration-300 
                  ${pathname === link.href ? "w-full" : "group-hover:w-full"}`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Call to Action */}
          <Link
            href="/Contact"
            className="bg-gradient-to-r from-[var(--primary-color)] to-pink-500 px-6 py-2.5 text-lg text-white font-semibold rounded-full
            shadow-lg hover:shadow-[0px_4px_15px_rgba(252,65,0,0.6)] transition-all duration-300 hover:scale-105"
          >
            Hire Me
          </Link>
        </div>
        {/* Mobile menu Button */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className="ri-menu-2-fill text-white"></i>
        </button>
      </div>
      {/* Side Menu with Smooth Transition */}
      <div className={`lg:hidden bg-transparent text-white border-y border-[--primary-color] px-[8%] overflow-hidden transition-all duration-500
        ease-in-out ${
           isMenuOpen ? 'max-h-96 py-5 opacity-100' : 'max-h-0 py-0 opacity-0'
        }`}>
<ul className="space-y-4 menu">
{navLinks.map(link => (
    <li key={link.name}>
        <Link
        href={link.href}
        className="block text-base relative"
        onClick={() => setIsMenuOpen(false)}
        >
            {link.name}
        </Link>
    </li>
))}
</ul>
      </div>
    </nav>
  );
}
