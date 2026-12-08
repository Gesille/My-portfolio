/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type GalleryItem = { src: string; kind?: string; alt?: string };

/** Grid of images; click one to open a full-screen viewer (← → Esc work). */
export default function Gallery({ items, title, columns = 4 }: { items: GalleryItem[]; title: string; columns?: 3 | 4 }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const active = index !== null ? items[index] : null;

  return (
    <>
      <div className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${columns === 4 ? "lg:grid-cols-4" : ""}`}>
        {items.map((img, i) => (
          <button
            key={img.src + i}
            onClick={() => setIndex(i)}
            aria-label={`Open image ${i + 1} of ${items.length}`}
            className="group relative aspect-[4/3] overflow-hidden border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10"
          >
            <img
              src={img.src}
              alt={img.alt ?? `${title} — image ${i + 1}`}
              loading="lazy"
              className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                img.kind === "phone" || img.kind === "image" ? "object-contain p-3" : "object-cover object-top"
              }`}
            />
            <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-widest text-ink/60">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition group-hover:bg-ink/20">
              <span className="flex h-9 w-9 scale-90 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {active && index !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 px-4 py-10 backdrop-blur-sm sm:px-16"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button onClick={close} aria-label="Close" className="absolute right-5 top-5 text-paper/70 hover:text-paper">
            <X className="h-7 w-7" />
          </button>
          <div className="relative flex h-full w-full max-w-5xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {active.kind === "page" ? (
              <div className="h-full w-full max-w-3xl overflow-y-auto bg-white shadow-2xl">
                <img src={active.src} alt={active.alt ?? title} className="block w-full" />
              </div>
            ) : (
              <img src={active.src} alt={active.alt ?? title} className="max-h-full max-w-full object-contain shadow-2xl" />
            )}
          </div>
          {items.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-paper/10 p-3 text-paper transition hover:bg-paper/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-paper/10 p-3 text-paper transition hover:bg-paper/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-paper/60">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </>
          )}
        </div>
      )}
    </>
  );
}
