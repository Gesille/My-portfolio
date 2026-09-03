"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Bodoni_Moda } from "next/font/google";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronLeft, ChevronRight, Smartphone, Globe, Maximize2 } from "lucide-react";
import { FaGithub, FaImage } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects, logoDesigns } from "@/Data/page";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-bodoni",
});

type Orientation = "portrait" | "landscape";
type ProjectCategory = "all" | "web" | "wordpress" | "mobile" | "desktop" | "design" | "logo";

// What an individual image actually IS. This is set explicitly in your data
// file — it is never guessed from pixel dimensions. "site" = a real website
// screenshot that should get the browser-chrome / phone-chrome treatment.
// "image" = a plain graphic (logo, mockup art, poster, etc.) that should
// just be shown as-is, with no browser frame and no "Web" badge.
type ImgType = "site" | "image";

// Raw shape allowed in Data/page.ts — either a plain string (defaults to
// "site" for backwards compatibility) or an object with an explicit type.
export type RawImage = string | { src: string; type?: ImgType };

type NormalizedImage = { src: string; type: ImgType };

function normalizeImages(images: RawImage[]): NormalizedImage[] {
  return images.map((img) =>
    typeof img === "string" ? { src: img, type: "site" } : { src: img.src, type: img.type ?? "site" }
  );
}

const categoryLabels: Record<ProjectCategory, string> = {
  all: "All Projects",
  web: "Web & Mobile Apps",
  wordpress: "WordPress",
  mobile: "Mobile Apps",
  desktop: "Desktop Apps",
  design: "UI/UX Design",
  logo: "Logo Design",
};

// Categories whose SITE screenshots are full, tall webpage captures rather
// than app-window or phone-shaped shots. These use the scrollable
// WebsitePageFrame instead of guessing from aspect ratio. This only ever
// applies to images whose type is "site" — plain graphic images in a
// wordpress project still render as a plain image, never as a fake site.
const FULL_PAGE_CATEGORIES: ProjectCategory[] = ["wordpress"];

export default function ProjectsSlider() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{ projectId: string; index: number } | null>(null);
  const [orientations, setOrientations] = useState<Record<string, Orientation>>({});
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

  // Detect real aspect ratio once each image loads. This is ONLY used to
  // decide phone-vs-browser framing for images whose type is "site" in a
  // non full-page category. It is never used to decide whether something
  // IS a website — that comes from the explicit `type` field in the data.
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
    <div className="px-6 lg:px-16 py-16 pt-32 bg-[#FAF7F2] text-[#2B2521] relative">
      <div className="text-center mb-12">
        <span className="text-[11px] font-medium tracking-[0.4em] text-[#8A7E6E] uppercase">
          Portfolio
        </span>
        <h2
          className={`${bodoni.className} italic mt-4 text-5xl lg:text-6xl font-medium text-[#2B2521] leading-[1.05]`}
        >
          Projects
        </h2>
        <div className="w-16 h-[1.5px] bg-[#B0202C] mx-auto mt-6" />
      </div>

      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {availableCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setExpanded(null);
            }}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
              activeCategory === category
                ? "border-[#B0202C] bg-[#B0202C] text-white shadow-md shadow-[#B0202C]/20"
                : "border-[#B08D57]/25 bg-white/40 text-[#8A7E6E] hover:border-[#B0202C]/50 hover:text-[#2B2521]"
            }`}
          >
            {categoryLabels[category] ?? category}
          </button>
        ))}
      </div>

      {activeCategory === "logo" ? (
        <LogoGrid logos={logoDesigns} />
      ) : visibleProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#B08D57]/30 bg-[#F1ECE2]/30 p-12 text-center text-[#8A7E6E]">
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
            const images = normalizeImages(project.images as RawImage[]);
            const activeIdx = getActiveIndex(project.id, images.length);
            const activeImg = images[activeIdx];
            const activeOrientation = orientations[activeImg.src] ?? "landscape";
            const hasMultipleImages = images.length > 1;
            const category = (project.category ?? "web") as ProjectCategory;
            const isFullPageSite = FULL_PAGE_CATEGORIES.includes(category);
            const isSiteShot = activeImg.type === "site";

            return (
              <SwiperSlide key={project.id}>
                <div className="grid md:grid-cols-2 gap-10 items-center">
                  {/* Left side */}
                  <div>
                    <h2 className={`${bodoni.className} italic text-5xl md:text-7xl text-[#B08D57]/25 select-none`}>
                      {project.id}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-4">
                      {project.logo && (
                        <div className="flex h-16 w-28 items-center justify-center rounded-xl border border-[#B08D57]/25 bg-white p-2">
                          <Image
                            src={project.logo}
                            alt={`${project.title} logo`}
                            width={112}
                            height={64}
                            className="max-h-12 w-auto object-contain"
                          />
                        </div>
                      )}
                      <h2 className={`${bodoni.className} italic text-3xl md:text-4xl text-[#2B2521]`}>{project.title}</h2>
                    </div>

                    <p className={`text-[#4A4238] mt-4 text-lg leading-relaxed ${!isExpanded ? "line-clamp-3" : ""}`}>
                      {project.desc}
                    </p>
                    {project.desc.length > 150 && (
                      <button
                        onClick={() => setExpanded(isExpanded ? null : project.id)}
                        className="mt-2 text-sm text-[#B0202C] font-semibold hover:underline transition"
                      >
                        {isExpanded ? "Read Less" : "Read More"}
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                      {project.tech.map((tech: string, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/40 border border-[#B08D57]/25 shadow-sm hover:scale-105 hover:border-[#B0202C]/50 transition-all duration-300"
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-[#B0202C]"></span>
                          <span className="text-sm font-medium text-[#2B2521]">{tech}</span>
                        </div>
                      ))}
                    </div>

                    {project.plugins && project.plugins.length > 0 && (
                      <div className="mt-6">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A7E6E]">Plugins & Integrations</p>
                        <div className="flex flex-wrap gap-2">
                          {project.plugins.map((plugin: string) => (
                            <span key={plugin} className="rounded-full border border-[#B08D57]/30 bg-[#B08D57]/10 px-3 py-1.5 text-xs font-medium text-[#4A4238]">
                              {plugin}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.features && project.features.length > 0 && (
                      <div className="mt-6 grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature: string) => (
                          <div key={feature} className="rounded-xl border border-[#B08D57]/25 bg-white/40 px-4 py-3 text-sm text-[#4A4238]">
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
                          className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#B0202C] shadow-md text-white font-semibold tracking-wide hover:scale-105 hover:bg-[#94151F] transition-all duration-500"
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

                  {/* Right side — Hero preview, framed by what the image actually is */}
                  <div className="relative flex flex-col items-center">
                    <div className="absolute sm:-inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#B0202C]/10 via-[#B08D57]/10 to-[#B08D57]/5 blur-2xl opacity-70" />

                    <div className="relative w-full flex justify-center">
                      {!isSiteShot ? (
                        <PlainImageCard
                          src={activeImg.src}
                          alt={`${project.title} — image ${activeIdx + 1}`}
                          onLoad={registerOrientation}
                        />
                      ) : isFullPageSite ? (
                        <WebsitePageFrame
                          src={activeImg.src}
                          alt={`${project.title} — screenshot ${activeIdx + 1}`}
                          label={project.title}
                          onLoad={registerOrientation}
                        />
                      ) : activeOrientation === "portrait" ? (
                        <PhoneFrame
                          src={activeImg.src}
                          alt={`${project.title} — screenshot ${activeIdx + 1}`}
                          onLoad={registerOrientation}
                        />
                      ) : (
                        <BrowserFrame
                          src={activeImg.src}
                          alt={`${project.title} — screenshot ${activeIdx + 1}`}
                          label={project.title}
                          onLoad={registerOrientation}
                        />
                      )}

                      {/* Type badge — reflects what the image IS, not its shape */}
                      <span className="absolute -top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B2521]/90 border border-[#B08D57]/30 text-[10px] font-semibold uppercase tracking-widest text-white/80 shadow-lg">
                        {!isSiteShot ? (
                          <FaImage className="w-3 h-3" />
                        ) : isFullPageSite || activeOrientation === "landscape" ? (
                          <Globe className="w-3 h-3" />
                        ) : (
                          <Smartphone className="w-3 h-3" />
                        )}
                        {!isSiteShot
                          ? "Image"
                          : isFullPageSite
                          ? "WordPress"
                          : activeOrientation === "portrait"
                          ? "Mobile"
                          : "Web"}
                      </span>

                      {hasMultipleImages && (
                        <span className="absolute -top-3 right-3 z-20 px-3 py-1 rounded-full bg-[#2B2521]/90 border border-[#B08D57]/30 text-[10px] font-semibold tracking-widest text-white/60 shadow-lg">
                          {String(activeIdx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                        </span>
                      )}

                      <button className="prev-btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-[#2B2521]/50 hover:bg-[#2B2521]/80 p-3 rounded-full transition z-30">
                        <ChevronLeft className="w-6 h-6 text-white" />
                      </button>
                      <button className="next-btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-[#2B2521]/50 hover:bg-[#2B2521]/80 p-3 rounded-full transition z-30">
                        <ChevronRight className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Full gallery */}
                <ProjectGallery
                  project={{ id: project.id, title: project.title, images: images as RawImage[] }}
                  isFullPageSite={isFullPageSite}
                  orientations={orientations}
                  registerOrientation={registerOrientation}
                  onOpen={(index) => setLightbox({ projectId: project.id, index })}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}

      {/* Lightbox — framing adapts to what the image IS (site vs plain image),
          and for site shots, to its real orientation. Full-page site
          screenshots get a scrollable viewer instead of being shrunk. */}
      {lightbox && (() => {
        const project = projects.find((p) => p.id === lightbox.projectId);
        if (!project) return null;
        const images = normalizeImages(project.images as RawImage[]);
        const total = images.length;
        const img = images[lightbox.index];
        const orientation = orientations[img.src] ?? "landscape";
        const category = (project.category ?? "web") as ProjectCategory;
        const isFullPageSite = FULL_PAGE_CATEGORIES.includes(category);
        const isSiteShot = img.type === "site";
        const useScrollViewer = isSiteShot && isFullPageSite;
        const goTo = (next: number) => setLightbox({ projectId: project.id, index: (next + total) % total });

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2521]/95 backdrop-blur-sm px-6 py-10"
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
                useScrollViewer
                  ? "h-[85vh] max-w-3xl w-full"
                  : isSiteShot && orientation === "portrait"
                  ? "h-[85vh] max-w-sm w-full"
                  : "h-[70vh] max-w-5xl w-full"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {useScrollViewer ? (
                // Scrollable viewer: the image keeps its natural width/height
                // ratio and the user scrolls the frame, like a real webpage.
                <div className="h-full w-full overflow-y-auto rounded-lg shadow-2xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={`${project.title} — item ${lightbox.index + 1}`}
                    onLoad={(e) =>
                      registerOrientation(img.src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                    }
                    className="w-full h-auto block"
                  />
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={img.src}
                  alt={`${project.title} — item ${lightbox.index + 1}`}
                  onLoad={(e) =>
                    registerOrientation(img.src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                  }
                  className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
                />
              )}

              {total > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); goTo(lightbox.index - 1); }}
                    aria-label="Previous item"
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); goTo(lightbox.index + 1); }}
                    aria-label="Next item"
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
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
  isFullPageSite,
  orientations,
  registerOrientation,
  onOpen,
}: {
  project: { id: string; title: string; images: RawImage[] };
  isFullPageSite: boolean;
  orientations: Record<string, Orientation>;
  registerOrientation: (src: string, w: number, h: number) => void;
  onOpen: (index: number) => void;
}) {
  const images = useMemo(() => normalizeImages(project.images), [project.images]);

  return (
    <div className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8A7E6E]">
            Gallery
          </span>
          <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-[#B08D57]/30 to-transparent" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img, i) => {
          const orientation = orientations[img.src];
          const isSiteShot = img.type === "site";
          return (
            <button
              key={img.src + i}
              onClick={() => onOpen(i)}
              aria-label={`Open item ${i + 1} of ${images.length} for ${project.title}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#B08D57]/25 bg-[#F1ECE2] shadow-sm transition-all duration-300 hover:border-[#B0202C]/50 hover:shadow-lg hover:shadow-[#B0202C]/10 hover:-translate-y-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={`${project.title} — item ${i + 1}`}
                loading="lazy"
                onLoad={(e) =>
                  registerOrientation(img.src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                }
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.06] ${
                  isSiteShot && isFullPageSite
                    ? "object-cover object-top" // show the top/header of the page, not a random middle slice
                    : isSiteShot && orientation === "portrait"
                    ? "object-contain bg-[#F1ECE2] p-3"
                    : isSiteShot
                    ? "object-cover"
                    : "object-contain bg-white p-3" // plain graphic — never crop or fake-crop it
                }`}
              />

              {/* Bottom scrim + index, always faintly present for legibility */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-widest text-white/80">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Type chip — reflects the explicit type, never a shape guess */}
              <span className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2B2521]/60 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-wider text-white/80">
                {!isSiteShot ? (
                  <FaImage className="w-2.5 h-2.5" />
                ) : isFullPageSite || orientation === "landscape" ? (
                  <Globe className="w-2.5 h-2.5" />
                ) : (
                  <Smartphone className="w-2.5 h-2.5" />
                )}
              </span>

              {/* Hover reveal */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/25 transition-colors duration-300">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/30 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {images.length === 0 && (
        <p className="text-sm text-[#8A7E6E] py-8 text-center">No items in this project yet.</p>
      )}
    </div>
  );
}

/* ---------- Logo Design Grid ---------- */

type LogoDesign = {
  id: string;
  name: string;
  client: string;
  desc: string;
  images?: string[]; // supports multiple design variants for the same logo
};

function LogoGrid({ logos }: { logos: LogoDesign[] }) {
  const [lightbox, setLightbox] = useState<{ logoId: string; index: number } | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightbox((prev) => {
        if (!prev) return prev;
        const logo = logos.find((l) => l.id === prev.logoId);
        if (!logo) return prev;
        const total = (logo.images ?? []).length;
        if (total === 0) return prev;
        return { logoId: prev.logoId, index: (prev.index + delta + total) % total };
      });
    },
    [logos]
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, stepLightbox]);

  if (logos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#B08D57]/30 bg-[#F1ECE2]/30 p-12 text-center text-[#8A7E6E]">
        No logo designs have been added yet.
      </div>
    );
  }

  const activeLogo = lightbox ? logos.find((l) => l.id === lightbox.logoId) : null;
  const activeLogoImages = activeLogo?.images ?? [];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {logos.map((logo) => {
          const logoImages = logo.images ?? [];
          const cover = logoImages[0];
          const variantCount = logoImages.length;
          return (
            <div
              key={logo.id}
              className="group rounded-2xl border border-[#B08D57]/25 bg-[#F1ECE2]/40 p-6 transition-all duration-300 hover:border-[#B0202C]/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#B0202C]/10"
            >
              <button
                type="button"
                onClick={() => setLightbox({ logoId: logo.id, index: 0 })}
                aria-label={`Enlarge ${logo.name} logo`}
                disabled={variantCount === 0}
                className="relative flex h-48 w-full items-center justify-center rounded-xl bg-white p-6 border border-[#B08D57]/15 cursor-zoom-in overflow-hidden disabled:cursor-default"
              >
                {cover ? (
                  <Image
                    src={cover}
                    alt={`${logo.name} logo`}
                    width={320}
                    height={180}
                    className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-sm text-[#8A7E6E]">No image</span>
                )}

                {variantCount > 1 && (
                  <span className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-[#2B2521]/85 text-[10px] font-semibold tracking-widest text-white/85">
                    {variantCount} designs
                  </span>
                )}

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors duration-300">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#2B2521]/70 backdrop-blur-md border border-white/20 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                    <Maximize2 className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>
              </button>

              <h3 className={`${bodoni.className} italic mt-4 text-lg text-[#2B2521]`}>{logo.name}</h3>
              <p className="text-sm font-medium text-[#B0202C]">{logo.client}</p>
              <p className="mt-2 text-sm text-[#4A4238] leading-relaxed">{logo.desc}</p>

              {variantCount > 1 && (
                <div className="mt-4 flex gap-2">
                  {logoImages.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setLightbox({ logoId: logo.id, index: i })}
                      aria-label={`View ${logo.name} design ${i + 1}`}
                      className="h-12 w-12 rounded-lg border border-[#B08D57]/25 bg-white p-1.5 hover:border-[#B0202C]/50 transition"
                    >
                      <Image src={img} alt={`${logo.name} variant ${i + 1}`} width={40} height={40} className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Logo lightbox — large view with variant navigation */}
      {lightbox && activeLogo && activeLogoImages.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2521]/95 backdrop-blur-sm px-6 py-10"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl leading-none transition-colors"
          >
            &times;
          </button>

          <div
            className="relative flex h-[75vh] w-full max-w-3xl items-center justify-center rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeLogoImages[lightbox.index]}
              alt={`${activeLogo.name} — design ${lightbox.index + 1}`}
              className="max-h-full max-w-full object-contain p-10"
            />

            {activeLogoImages.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
                  aria-label="Previous design"
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
                  aria-label="Next design"
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}
          </div>

          <div className="mt-4 text-center">
            <p className={`${bodoni.className} italic text-xl text-white`}>{activeLogo.name}</p>
            {activeLogoImages.length > 1 && (
              <p className="mt-1 text-xs font-semibold tracking-widest text-white/50">
                {String(lightbox.index + 1).padStart(2, "0")} / {String(activeLogoImages.length).padStart(2, "0")}
              </p>
            )}
          </div>
        </div>
      )}
    </>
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
    <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/19] rounded-[2.5rem] border-[6px] border-[#2B2521] bg-black shadow-2xl shadow-black/30 ring-1 ring-[#B08D57]/30 overflow-hidden">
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
    <div className="relative w-full aspect-video sm:aspect-[16/10] rounded-2xl border border-[#B08D57]/30 bg-[#2B2521] shadow-2xl shadow-black/20 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#2B2521] border-b border-[#B08D57]/20">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 text-[10px] text-white/50 truncate">{label}</span>
      </div>
      <div className="relative w-full h-[calc(100%-2.25rem)] bg-[#F1ECE2]">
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

/* ---------- Full-page website frame (for full-page site screenshots) ----------
   Full-page captures are usually much taller than wide, so instead of
   forcing them into a fixed-aspect box (which crops or squishes them),
   this frame gives a fixed viewport height and lets the image scroll
   inside it, like an actual browser window. Only ever used for images
   whose type is explicitly "site". */

function WebsitePageFrame({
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
    <div className="relative w-full h-[420px] sm:h-[480px] rounded-2xl border border-[#B08D57]/30 bg-[#2B2521] shadow-2xl shadow-black/20 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#2B2521] border-b border-[#B08D57]/20">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 text-[10px] text-white/50 truncate">{label}</span>
        <span className="ml-auto text-[9px] uppercase tracking-widest text-white/30">scroll ↕</span>
      </div>
      <div className="relative w-full h-[calc(100%-2.25rem)] overflow-y-auto bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onLoad={(e) => onLoad(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}

/* ---------- Plain image card ----------
   For images whose type is "image" (not a website screenshot) — logos,
   graphics, posters, etc. No browser chrome, no phone chrome, no
   "Web"/"Mobile" label. Just the image itself. */

function PlainImageCard({
  src,
  alt,
  onLoad,
}: {
  src: string;
  alt: string;
  onLoad: (src: string, w: number, h: number) => void;
}) {
  return (
    <div className="relative w-full rounded-2xl border border-[#B08D57]/30 shadow-2xl shadow-black/20 overflow-hidden bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onLoad={(e) => onLoad(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
        className="w-full h-auto block"
      />
    </div>
  );
}