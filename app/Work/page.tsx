'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import Image from "next/image";
import { useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { ChevronLeft, ChevronRight, Smartphone} from "lucide-react";
import { FaGithub, FaImage } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "@/Data/page";

export default function ProjectsSlider() {
  const [expanded, setExpanded] = useState<string | null>(null);
  // Tracks which image is active in the hero preview, per project id.
  const [activeImage, setActiveImage] = useState<Record<string, number>>({});
  // Lightbox state: which project's gallery is open, and which image index.
  const [lightbox, setLightbox] = useState<{ projectId: string; index: number } | null>(null);



  const getActiveIndex = (projectId: string, total: number) => {
    const idx = activeImage[projectId] ?? 0;
    return idx < total ? idx : 0;
  };

  const activeProject = lightbox ? projects.find((p) => p.id === lightbox.projectId) : null;

  const closeLightbox = () => setLightbox(null);
  const stepLightbox = (delta: number) => {
    if (!lightbox || !activeProject) return;
    const total = activeProject.images.length;
    setLightbox({ projectId: lightbox.projectId, index: (lightbox.index + delta + total) % total });
  };

  // Keyboard navigation for the lightbox.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox]);

  return (
    <div className="px-8 lg:px-16 py-16 text-white relative pt-32">
      <style jsx global>{`
        @keyframes lightboxFade {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes lightboxIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      <Swiper
        modules={[Navigation, EffectFade]}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={800}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        spaceBetween={50}
        slidesPerView={1}
      >
        {projects.map((project) => {
          const isExpanded = expanded === project.id;
          const activeIdx = getActiveIndex(project.id, project.images.length);
          const hasMultipleImages = project.images.length > 1;

          return (
            <SwiperSlide key={project.id}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                {/* Left Side */}
                <div>
                  <h2 className="text-5xl md:text-7xl font-extrabold text-gray-600/20 select-none">{project.id}</h2>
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

                  {/* Tech Stack */}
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

                  {/* Buttons */}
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

                {/* Right Side — Image Gallery */}
                <div className="relative flex flex-col items-center">
                  <div className="relative flex justify-center w-full">
                    <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-cyan-400/10 blur-2xl opacity-70" />
                    <div className="group relative w-full h-72 sm:h-96 md:h-[32rem] rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950/30 shadow-2xl shadow-black/40">
                      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">
                        <span>Selected case study</span>
                        <span className="flex items-center gap-3">
                          {hasMultipleImages && (
                            <span className="text-white/50 tracking-widest">
                              {String(activeIdx + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}
                            </span>
                          )}
                          <span className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.9)]" />
                            Preview
                          </span>
                        </span>
                      </div>

                      {/* Main image with crossfade */}
                      {project.images.map((src, i) => (
                        <Image
                          key={src + i}
                          src={src}
                          alt={`${project.title} — screenshot ${i + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          priority={i === 0}
                          className={`object-contain p-4 pt-12 sm:p-6 sm:pt-14 md:p-8 md:pt-16 transition-opacity duration-500 ease-out group-hover:scale-[1.025] ${
                            i === activeIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                          }`}
                        />
                      ))}

                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-950/70 to-transparent pointer-events-none" />
                    </div>

                    {/* Case-study slide navigation (between projects) */}
                    <button className="prev-btn absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 sm:p-3 rounded-full transition z-30">
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </button>
                    <button className="next-btn absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-3 rounded-full transition z-30">
                      <ChevronRight className="w-6 h-6 text-white" />
                    </button>
                  </div>

                </div>
              </div>

              {/* Full-width Project Gallery — every screenshot for this project, laid out professionally.
                  Push more paths into this project's `images` array and they appear here automatically. */}
              <div className="mt-12">
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40">
                    Gallery
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/30">
                    {String(project.images.length).padStart(2, "0")} {project.images.length === 1 ? "image" : "images"}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {project.images.map((src, i) => (
                    <button
                      key={src + i}
                      onClick={() => setLightbox({ projectId: project.id, index: i })}
                      aria-label={`Open screenshot ${i + 1} of ${project.images.length} for ${project.title}`}
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-gray-900/60 shadow-md shadow-black/30 transition-all duration-300 hover:border-pink-500/60 hover:shadow-pink-500/10 hover:-translate-y-0.5"
                    >
                      <Image
                        src={src}
                        alt={`${project.title} — screenshot ${i + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="absolute bottom-2 right-2 text-[10px] font-semibold tracking-widest text-white/0 group-hover:text-white/80 transition-colors duration-300">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Lightbox overlay */}
      {lightbox && (() => {
        const project = projects.find((p) => p.id === lightbox.projectId);
        if (!project) return null;
        const total = project.images.length;
        const goTo = (next: number) => {
          const wrapped = (next + total) % total;
          setLightbox({ projectId: project.id, index: wrapped });
        };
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
              className="relative w-full max-w-5xl h-[70vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={project.images[lightbox.index]}
                alt={`${project.title} — screenshot ${lightbox.index + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />

              {total > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(lightbox.index - 1);
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 bg-black/40 hover:bg-black/70 p-3 rounded-full transition"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(lightbox.index + 1);
                    }}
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