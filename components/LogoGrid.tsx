/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { logoDesigns } from "@/data/logos";

/** Logo Design tab: a large showcase per logo + all its variations. */
export default function LogoGrid() {
  if (logoDesigns.length === 0) {
    return (
      <div className="border border-dashed border-gold/30 bg-paper-2/40 p-12 text-center text-muted">
        No logo designs have been added yet.
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {logoDesigns.map((logo) => (
        <LogoShowcase key={logo.id} logo={logo} />
      ))}
    </div>
  );
}

function LogoShowcase({ logo }: { logo: (typeof logoDesigns)[number] }) {
  const [active, setActive] = useState(0);
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 lg:gap-14">
      <div className="relative">
        <div className="absolute -inset-3 border border-gold/40" />
        <div className="absolute -bottom-3 -right-3 z-10 h-6 w-6 bg-accent" />
        <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-white">
          <img src={logo.images[active]} alt={`${logo.name} logo`} className="h-full w-full object-contain p-8" />
        </div>
      </div>
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{logo.client}</span>
        <h2 className="mt-3 font-serif text-4xl font-medium italic leading-tight text-ink md:text-5xl">{logo.name}</h2>
        <span className="rule mt-6" />
        <p className="mt-6 text-lg leading-relaxed text-body">{logo.desc}</p>

        <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
          {logo.images.length} variations
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {logo.images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show variation ${i + 1}`}
              className={`h-16 w-16 overflow-hidden border bg-white p-1.5 transition ${
                i === active ? "border-accent" : "border-gold/30 hover:border-accent/60"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
