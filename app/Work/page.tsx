'use client'
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, EffectFade } from "swiper/modules";
import { useCallback, useEffect, useMemo, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronLeft, ChevronRight, Smartphone, Globe, Maximize2 } from "lucide-react";
import { FaGithub, FaImage } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects, logoDesigns } from "@/Data/page";

type Orientation = "portrait" | "landscape";
type GalleryFilter = "all" | "portrait" | "landscape";
type ProjectCategory = "all" | "web" | "wordpress" | "mobile" | "desktop" | "design" | "logo";

const categoryLabels: Record<ProjectCategory, string> = {
  all: "All Projects",
  web: "Web Apps",
  wordpress: "WordPress",
  mobile: "Mobile Apps",
  desktop: "Desktop Apps",
  design: "UI/UX Design",
  logo: "Logo Design",
};

export default function ProjectsSlider() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{ projectId: string; index: number } | null>(null);
  const [orientations, setOrientations] = useState<Record<string, Orientation>>({});
  const [galleryFilter, setGalleryFilter] = useState<Record<string, GalleryFilter>>({});
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const availableCategories = useMemo(() => {
    const categories = new Set<ProjectCategory>(["all", "wordpress", "logo"]);
    projects.forEach((project) => categories.add((project.category ?? "web") as ProjectCategory));
    return Array.from(categories);
  }, []);

  const visibleProjects = useMemo(
    () => projects.filter((project) => activeCategory === "all" || (project.category ?? "web") === activeCategory),
    [activeCategory]
  );

  // Detect real aspect ratio once each image loads, so we know whether
  // to frame it like a phone or a browser window.
  const registerOrientation = useCallback((src: string, w: number, h: number) => {
    setOrientations((prev) => {
      const next: Orientation = h > w * 1.1 ? "portrait" : "landscape";
      if (prev[src] === next) return prev;
      return { ...prev, [src]: next };
    });
  }, []);

  const getActiveIndex = (projectId: string, total: number) => {
    const idx = activeImage[projectId] ?? 0;
    return idx < total ? idx : 0;
  };

  const activeProject = lightbox ? projects.find((p) => p.id === lightbox.projectId) : null;
  const closeLightbox = () => setLightbox(null);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const proj = projects.find((p) => p.id === prev.projectId);
      if (!proj) return prev;
      const total = proj.images.length;
      return { projectId: prev.projectId, index: (prev.index + delta + total) % total };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, stepLightbox]);

  return (
    <div className="px-8 lg:px-16 py-16 text-white relative pt-32">
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {availableCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setExpanded(null);
            }}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              activeCategory === category
                ? "border-pink-500 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-pink-500/20"
                : "border-white/10 bg-white/5 text-white/60 hover:border-pink-500/60 hover:text-white"
            }`}
          >
            {categoryLabels[category] ?? category}
          </button>
        ))}
      </div>

      {activeCategory === "logo" ? (
        <LogoGrid logos={logoDesigns} />
      ) : visibleProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-12 text-center text-white/60">
          No projects have been added to this category yet.
        </div>
      ) : (
        <Swiper
          modules={[Navigation, EffectFade]}
          loop
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={800}
          navigation={{ nextEl: ".next-btn", prevEl: ".prev-btn" }}
          spaceBetween={50}
          slidesPerView={1}
        >
          {visibleProjects.map((project) => {
            const isExpanded = expanded === project.id;
            const activeIdx = getActiveIndex(project.id, project.images.length);
            const activeSrc = project.images[activeIdx];
            const activeOrientation = orientations[activeSrc] ?? "landscape";
            const hasMultipleImages = project.images.length > 1;

            return (
              <SwiperSlide key={project.id}>
                <div className="grid md:grid-cols-2 gap-10 items-center">
                  {/* Left side */}
                  <div>
                    <h2 className="text-5xl md:text-7xl font-extrabold text-gray-600/20 select-none">
                      {project.id}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-4">
                      {project.logo && (
                        <div className="flex h-16 w-28 items-center justify-center rounded-xl border border-white/10 bg-white p-2">
                          <Image
                            src={project.logo}
                            alt={`${project.title} logo`}
                            width={112}
                            height={64}
                            className="max-h-12 w-auto object-contain"
                          />
                        </div>
                      )}
                      <h2 className="text-3xl md:text-4xl font-bold">{project.title}</h2>
                    </div>

                    <p className={`text-gray-300 mt-4 text-lg leading-relaxed ${!isExpanded ? "line-clamp-3" : ""}`}>
                      {project.desc}
                    </p>
                    {project.desc.length > 150 && (
                      <button
                        onClick={() => setExpanded(isExpanded ? null : project.id)}
                        className="mt-2 text-sm text-pink-500 font-semibold hover:underline transition"
                      >
                        {isExpanded ? "Read Less" : "Read More"}
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                      {project.tech.map((tech: string, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900/70 border border-gray-700 shadow-md hover:scale-105 hover:border-pink-500 transition-all duration-300"
                        >
                          <span className="w-3 h-3 rounded-full bg-pink-500"></span>
                          <span className="text-sm font-medium">{tech}</span>
                        </div>
                      ))}
                    </div>

                    {project.plugins && project.plugins.length > 0 && (
                      <div className="mt-6">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/40">Plugins & Integrations</p>
                        <div className="flex flex-wrap gap-2">
                          {project.plugins.map((plugin: string) => (
                            <span key={plugin} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-100">
                              {plugin}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.features && project.features.length > 0 && (
                      <div className="mt-6 grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature: string) => (
                          <div key={feature} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75">
                            {feature}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-4 mt-6">
                      {project.links?.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 shadow-lg text-white font-semibold hover:scale-105 hover:from-pink-500 hover:to-purple-600 transition-all duration-500"
                        >
                          {link.icon === "github" && <FaGithub className="w-5 h-5" />}
                          {link.icon === "external" && <FiExternalLink className="w-5 h-5" />}
                          {link.icon === "device" && <Smartphone className="w-4 h-4" />}
                          {link.icon === "image" && <FaImage className="w-4 h-4" />}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Right side — Hero preview, framed by device type */}
                  <div className="relative flex flex-col items-center">
                    <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-cyan-400/10 blur-2xl opacity-70" />

                    <div className="relative w-full flex justify-center">
                      {activeOrientation === "portrait" ? (
                        <PhoneFrame
                          src={activeSrc}
                          alt={`${project.title} — screenshot ${activeIdx + 1}`}
                          onLoad={registerOrientation}
                        />
                      ) : (
                        <BrowserFrame
                          src={activeSrc}
                          alt={`${project.title} — screenshot ${activeIdx + 1}`}
                          label={project.title}
                          onLoad={registerOrientation}
                        />
                      )}

                      {/* Platform badge */}
                      <span className="absolute -top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-950/90 border border-white/10 text-[10px] font-semibold uppercase tracking-widest text-white/70 shadow-lg">
                        {activeOrientation === "portrait" ? (
                          <Smartphone className="w-3 h-3" />
                        ) : (
                          <Globe className="w-3 h-3" />
                        )}
                        {activeOrientation === "portrait" ? "Mobile" : "Web"}
                      </span>

                      {hasMultipleImages && (
                        <span className="absolute -top-3 right-3 z-20 px-3 py-1 rounded-full bg-gray-950/90 border border-white/10 text-[10px] font-semibold tracking-widest text-white/50 shadow-lg">
                          {String(activeIdx + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}
                        </span>
                      )}

                      <button className="prev-btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-black/40 hover:bg-black/70 p-3 rounded-full transition z-30">
                        <ChevronLeft className="w-6 h-6 text-white" />
                      </button>
                      <button className="next-btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-black/40 hover:bg-black/70 p-3 rounded-full transition z-30">
                        <ChevronRight className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Full gallery */}
                <ProjectGallery
                  project={project}
                  orientations={orientations}
                  registerOrientation={registerOrientation}
                  filter={galleryFilter[project.id] ?? "all"}
                  setFilter={(f) => setGalleryFilter((prev) => ({ ...prev, [project.id]: f }))}
                  onOpen={(index) => setLightbox({ projectId: project.id, index })}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}

      {/* Lightbox — width adapts to the image's real orientation */}
      {lightbox && (() => {
        const project = projects.find((p) => p.id === lightbox.projectId);
        if (!project) return null;
        const total = project.images.length;
        const src = project.images[lightbox.index];
        const orientation = orientations[src] ?? "landscape";
        const goTo = (next: number) => setLightbox({ projectId: project.id, index: (next + total) % total });

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm px-6 py-10"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close gallery"
              className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl leading-none transition-colors"
            >
              &times;
            </button>

            <div
              className={`relative flex items-center justify-center ${
                orientation === "portrait" ? "h-[85vh] max-w-sm w-full" : "h-[70vh] max-w-5xl w-full"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${project.title} — screenshot ${lightbox.index + 1}`}
                onLoad={(e) =>
                  registerOrientation(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                }
                className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              />

              {total > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); goTo(lightbox.index - 1); }}
                    aria-label="Previous screenshot"
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 bg-black/40 hover:bg-black/70 p-3 rounded-full transition"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); goTo(lightbox.index + 1); }}
                    aria-label="Next screenshot"
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 bg-black/40 hover:bg-black/70 p-3 rounded-full transition"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </>
              )}
            </div>

            {total > 1 && (
              <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-white/60"
                onClick={(e) => e.stopPropagation()}
              >
                {String(lightbox.index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

/* ---------- Gallery ---------- */

function ProjectGallery({
  project,
  orientations,
  registerOrientation,
  filter,
  setFilter,
  onOpen,
}: {
  project: { id: string; title: string; images: string[] };
  orientations: Record<string, Orientation>;
  registerOrientation: (src: string, w: number, h: number) => void;
  filter: GalleryFilter;
  setFilter: (f: GalleryFilter) => void;
  onOpen: (index: number) => void;
}) {
  const counts = useMemo(() => {
    let web = 0;
    let mobile = 0;
    project.images.forEach((src) => {
      const o = orientations[src];
      if (o === "portrait") mobile += 1;
      else if (o === "landscape") web += 1;
    });
    return { web, mobile };
  }, [project.images, orientations]);

  const visible = project.images
    .map((src, i) => ({ src, i }))
    .filter(({ src }) => {
      if (filter === "all") return true;
      return orientations[src] === filter;
    });

  const filters: { key: GalleryFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: project.images.length },
    { key: "landscape", label: "Web", count: counts.web },
    { key: "portrait", label: "Mobile", count: counts.mobile },
  ];

  return (
    <div className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40">
            Gallery
          </span>
          <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        {project.images.length > 1 && (
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-gray-900/70 border border-white/10">
            {filters
              .filter((f) => f.key === "all" || f.count > 0)
              .map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all duration-300 ${
                    filter === f.key
                      ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {f.label}
                  <span className="ml-1.5 opacity-60">{f.count}</span>
                </button>
              ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {visible.map(({ src, i }) => {
          const orientation = orientations[src];
          return (
            <button
              key={src + i}
              onClick={() => onOpen(i)}
              aria-label={`Open screenshot ${i + 1} of ${project.images.length} for ${project.title}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-gray-950 shadow-md shadow-black/30 transition-all duration-300 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 hover:-translate-y-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${project.title} — screenshot ${i + 1}`}
                loading="lazy"
                onLoad={(e) =>
                  registerOrientation(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                }
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.06] ${
                  orientation === "portrait" ? "object-contain bg-gray-950 p-3" : "object-cover"
                }`}
              />

              {/* Bottom scrim + index, always faintly present for legibility */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-widest text-white/60">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Orientation chip */}
              {orientation && (
                <span className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-wider text-white/70">
                  {orientation === "portrait" ? (
                    <Smartphone className="w-2.5 h-2.5" />
                  ) : (
                    <Globe className="w-2.5 h-2.5" />
                  )}
                </span>
              )}

              {/* Hover reveal */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="text-sm text-white/40 py-8 text-center">No screenshots in this view yet.</p>
      )}
    </div>
  );
}

/* ---------- Logo Design Grid ---------- */

function LogoGrid({
  logos,
}: {
  logos: { id: string; name: string; client: string; desc: string; image: string }[];
}) {
  if (logos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-12 text-center text-white/60">
        No logo designs have been added yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {logos.map((logo) => (
        <div
          key={logo.id}
          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-pink-500/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-pink-500/10"
        >
          <div className="flex h-28 items-center justify-center rounded-xl bg-white p-4">
            <Image
              src={logo.image}
              alt={`${logo.name} logo`}
              width={160}
              height={80}
              className="max-h-20 w-auto object-contain"
            />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">{logo.name}</h3>
          <p className="text-sm font-medium text-pink-400">{logo.client}</p>
          <p className="mt-2 text-sm text-white/60 leading-relaxed">{logo.desc}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Device frames ---------- */

function PhoneFrame({
  src,
  alt,
  onLoad,
}: {
  src: string;
  alt: string;
  onLoad: (src: string, w: number, h: number) => void;
}) {
  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/19] rounded-[2.5rem] border-[6px] border-gray-800 bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10 overflow-hidden">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onLoad={(e) => onLoad(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}

function BrowserFrame({
  src,
  alt,
  label,
  onLoad,
}: {
  src: string;
  alt: string;
  label: string;
  onLoad: (src: string, w: number, h: number) => void;
}) {
  return (
    <div className="relative w-full aspect-video sm:aspect-[16/10] rounded-2xl border border-white/10 bg-gray-950 shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-900/80 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 text-[10px] text-white/40 truncate">{label}</span>
      </div>
      <div className="relative w-full h-[calc(100%-2.25rem)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onLoad={(e) => onLoad(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
          className="absolute inset-0 w-full h-full object-contain p-3"
        />
      </div>
    </div>
  );
}