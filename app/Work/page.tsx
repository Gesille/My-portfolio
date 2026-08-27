'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import { useCallback, useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronLeft, ChevronRight, Smartphone, Globe, Maximize2 } from "lucide-react";
import { FaGithub, FaImage } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "@/Data/page";

type Orientation = "portrait" | "landscape";

export default function ProjectsSlider() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{ projectId: string; index: number } | null>(null);
  const [orientations, setOrientations] = useState<Record<string, Orientation>>({});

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
const [galleryFilter, setGalleryFilter] = useState<Record<string, "all" | "portrait" | "landscape">>({});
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
        {projects.map((project) => {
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
                  <h2 className="text-3xl md:text-4xl font-bold mt-2">{project.title}</h2>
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

             {/* Full-width Project Gallery */}
<div className="mt-12">
  <div className="flex flex-wrap items-center gap-4 mb-5">
    <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40">
      Gallery
    </span>
    <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />

    {project.images.length > 1 && (
      <div className="flex items-center gap-1 p-1 rounded-full bg-gray-900/70 border border-white/10">
        {(["all", "landscape", "portrait"] as const).map((f) => {
          const isActive = (galleryFilter[project.id] ?? "all") === f;
          return (
            <button
              key={f}
              onClick={() => setGalleryFilter((prev) => ({ ...prev, [project.id]: f }))}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {f === "landscape" && <Globe className="w-3 h-3" />}
              {f === "portrait" && <Smartphone className="w-3 h-3" />}
              {f === "all" ? "All" : f === "landscape" ? "Web" : "Mobile"}
            </button>
          );
        })}
      </div>
    )}

    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/30">
      {String(project.images.length).padStart(2, "0")} {project.images.length === 1 ? "image" : "images"}
    </span>
  </div>

  <div className="columns-2 sm:columns-3 md:columns-4 gap-4">
    {project.images.map((src, i) => {
      const orientation = orientations[src] ?? "landscape";
      const filter = galleryFilter[project.id] ?? "all";
      if (filter !== "all" && orientations[src] && orientation !== filter) return null;

      return (
        <button
          key={src + i}
          onClick={() => setLightbox({ projectId: project.id, index: i })}
          aria-label={`Open screenshot ${i + 1} of ${project.images.length} for ${project.title}`}
          className="group relative block w-full mb-4 break-inside-avoid rounded-xl overflow-hidden border border-white/10 bg-gray-900/60 shadow-md shadow-black/30 transition-all duration-300 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 hover:-translate-y-1"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${project.title} — screenshot ${i + 1}`}
            loading="lazy"
            onLoad={(e) =>
              registerOrientation(src, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
            }
            className="w-full h-auto block object-contain bg-gray-950 transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {/* Always-on subtle vignette for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition-colors duration-300">
            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
              <Maximize2 className="w-3.5 h-3.5 text-white" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white">View</span>
            </div>
          </div>

          {/* Platform badge, top-left */}
          <span className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-[9px] font-semibold uppercase tracking-widest text-white/70">
            {orientation === "portrait" ? <Smartphone className="w-2.5 h-2.5" /> : <Globe className="w-2.5 h-2.5" />}
          </span>

          {/* Index, bottom-right */}
          <span className="absolute bottom-2 right-2 z-10 text-[10px] font-semibold tracking-widest text-white/0 group-hover:text-white/80 transition-colors duration-300">
            {String(i + 1).padStart(2, "0")}
          </span>
        </button>
      );
    })}
  </div>
</div>
            </SwiperSlide>
          );
        })}
      </Swiper>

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