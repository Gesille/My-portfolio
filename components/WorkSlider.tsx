"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { categoryLabels, coverImage, projects, type Category } from "@/data/projects";
import { logoDesigns } from "@/data/logos";
import ProjectFrame from "./ProjectFrame";
import StatusBadge from "./StatusBadge";
import Gallery from "./Gallery";
import LogoGrid from "./LogoGrid";

export type Filter = "all" | Category | "logo";

export default function WorkSlider({ initial = "all" }: { initial?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const filters = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category)));
    return [
      { id: "all" as Filter, label: "All Projects", count: projects.length },
      ...cats.map((c) => ({
        id: c as Filter,
        label: categoryLabels[c],
        count: projects.filter((p) => p.category === c).length,
      })),
      { id: "logo" as Filter, label: "Logo Design", count: logoDesigns.length },
    ];
  }, []);

  const list = useMemo(
    () => (filter === "all" || filter === "logo" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const project = list[Math.min(index, list.length - 1)];
  const total = list.length;

  const go = useCallback(
    (d: number) => {
      if (total < 2) return;
      setDir(d);
      setIndex((i) => (i + d + total) % total);
    },
    [total]
  );

  const jump = (i: number) => {
    setDir(i > index ? 1 : -1);
    setIndex(i);
  };

  useEffect(() => {
    if (filter === "logo") return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, filter]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) go(1);
    else if (info.offset.x > 80) go(-1);
  };

  const cover = project ? coverImage(project) : null;
  const host = project?.url ? new URL(project.url).hostname.replace("www.", "") : project?.title;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      {/* Filters */}
      <div className="mb-14 flex flex-wrap justify-center gap-3">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilter(f.id);
              setIndex(0);
            }}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
              filter === f.id
                ? "border-accent bg-accent text-paper shadow-md shadow-accent/20"
                : "border-gold/30 bg-white/40 text-muted hover:border-accent/50 hover:text-ink"
            }`}
          >
            {f.label}
            <span className={`ml-2 text-xs ${filter === f.id ? "text-paper/70" : "text-muted/70"}`}>{f.count}</span>
          </button>
        ))}
      </div>

      {filter === "logo" ? (
        <LogoGrid />
      ) : project ? (
        <>
          {/* Slide */}
          <div className="relative overflow-hidden pt-4">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={project.slug}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={onDragEnd}
                className="grid items-center gap-10 md:grid-cols-2 lg:gap-14"
              >
                {/* Left — text */}
                <div className="order-2 md:order-1">
                  <span className="select-none font-serif text-6xl italic leading-none text-gold/30 md:text-8xl">
                    {pad(projects.indexOf(project) + 1)}
                  </span>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                      {project.client ?? categoryLabels[project.category]}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-medium italic leading-tight text-ink md:text-5xl">
                    {project.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-body">{project.summary}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.slice(0, 8).map((t) => (
                      <span
                        key={t}
                        className="flex items-center gap-2 border border-gold/25 bg-white/50 px-3.5 py-1.5 text-sm font-medium text-ink"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/work/${project.slug}`} className="btn-primary">
                      View full project <ArrowRight className="h-4 w-4" />
                    </Link>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        {project.status === "live" ? "Visit site" : "Open preview"} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      project.links
                        ?.filter((l) => l.type !== "preview")
                        .slice(0, 1)
                        .map((l) => (
                          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                            {l.type === "github" ? <FaGithub className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                            {l.label}
                          </a>
                        ))
                    )}
                  </div>
                </div>

                {/* Right — preview */}
                <div className="relative order-1 md:order-2">
                  <div className="absolute -inset-4 bg-gradient-to-br from-accent/10 via-gold/10 to-gold/5 blur-2xl sm:-inset-6" />
                  <Link href={`/work/${project.slug}`} className="group relative block shadow-2xl shadow-ink/15" draggable={false}>
                    {cover && <ProjectFrame image={cover} label={host} placeholder={project.title} hoverScroll priority className="aspect-[16/11]" />}
                    <span className="absolute -top-3 left-3 z-10 bg-ink px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-paper/80">
                      {categoryLabels[project.category]}
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-between gap-6 border-y border-gold/25 py-5">
            <button
              onClick={() => go(-1)}
              disabled={total < 2}
              aria-label="Previous project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-accent hover:bg-accent hover:text-paper disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex flex-1 flex-col items-center gap-3">
              <span className="font-serif text-lg italic text-ink">
                {pad(Math.min(index, total - 1) + 1)} <span className="text-muted">/ {pad(total)}</span>
              </span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {list.map((p, i) => (
                  <button
                    key={p.slug}
                    onClick={() => jump(i)}
                    aria-label={`Go to ${p.title}`}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-1.5 bg-gold/40 hover:bg-gold"}`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => go(1)}
              disabled={total < 2}
              aria-label="Next project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-accent hover:bg-accent hover:text-paper disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Gallery of the current project */}
          {project.images && project.images.length > 1 && (
            <div className="mt-14">
              <div className="mb-6 flex items-center gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Gallery</span>
                <span className="h-px w-16 bg-gradient-to-r from-gold/40 to-transparent" />
              </div>
              <Gallery key={project.slug} items={project.images} title={project.title} />
            </div>
          )}

          {/* Index of all projects in this filter */}
          <div className="mt-20">
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Project index</span>
              <span className="h-px flex-1 bg-gold/25" />
            </div>
            <ol className="divide-y divide-gold/20 border-y border-gold/20">
              {list.map((p, i) => (
                <li key={p.slug}>
                  <button
                    onClick={() => {
                      jump(i);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-4 text-left transition ${
                      i === index ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  >
                    <span className="font-serif text-xl italic text-gold">{pad(projects.indexOf(p) + 1)}</span>
                    <span>
                      <span className="block font-serif text-xl italic sm:text-2xl">{p.title}</span>
                      <span className="block text-xs uppercase tracking-[0.18em] text-muted">
                        {p.client ? `${p.client} · ` : ""}
                        {categoryLabels[p.category]}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </>
      ) : null}
    </div>
  );
}
