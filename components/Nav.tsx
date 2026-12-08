"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-line bg-paper/95 shadow-sm backdrop-blur-md"
          : "border-line/50 bg-paper/85 backdrop-blur-sm"
      }`}
    >
      <nav className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
        {/* Your logo: Gise + burgundy lle */}
        <Link href="/" className="group font-logo text-3xl font-bold tracking-wide text-ink lg:text-[2.1rem]">
          Gise
          <span className="inline-block text-accent transition-transform duration-300 group-hover:rotate-6">lle</span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`group relative py-1 text-[15px] font-semibold tracking-wide transition-colors ${
                  isActive(l.href) ? "text-accent" : "text-ink/80 hover:text-accent"
                }`}
              >
                {l.name}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[2px] bg-accent transition-all duration-300 ${
                    isActive(l.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="btn-primary hidden !px-6 !py-2.5 sm:inline-flex">
            Hire Me
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span className={`h-[2px] w-6 rounded-full bg-ink transition ${open ? "translate-y-[8px] rotate-45" : ""}`} />
            <span className={`h-[2px] w-6 rounded-full bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-[2px] w-6 rounded-full bg-ink transition ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[480px]" : "max-h-0"}`}>
        <ul className="container-x border-t border-line pb-6">
          {links.map((l) => (
            <li key={l.href} className="border-b border-ink/10 last:border-0">
              <Link
                href={l.href}
                className={`flex items-center justify-between py-4 text-lg font-semibold ${
                  isActive(l.href) ? "text-accent" : "text-ink"
                }`}
              >
                {l.name}
                {isActive(l.href) && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </Link>
            </li>
          ))}
          <li className="pt-5">
            <Link href="/contact" className="btn-primary w-full">
              Hire Me
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
