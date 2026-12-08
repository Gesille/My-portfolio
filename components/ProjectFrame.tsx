/* eslint-disable @next/next/no-img-element */
import type { ProjectImage } from "@/data/projects";
import SmartImg from "./SmartImg";

/** Shows an image inside the right "frame" for what it is:
 *  browser window for websites, phone for mobile shots, plain for logos. */
export default function ProjectFrame({
  image,
  label,
  hoverScroll = false,
  className = "",
  priority = false,
  placeholder,
}: {
  image: ProjectImage;
  label?: string;
  hoverScroll?: boolean;
  className?: string;
  priority?: boolean;
  /** Text shown while the image loads (usually the project title) */
  placeholder?: string;
}) {
  const kind = image.kind ?? "site";
  const alt = image.alt ?? label ?? "Project screenshot";
  const loading = priority ? "eager" : "lazy";

  if (kind === "phone") {
    return (
      <div className={`flex items-center justify-center bg-paper-2 py-6 ${className}`}>
        <div className="relative aspect-[9/19] h-full max-h-[420px] overflow-hidden rounded-[2rem] border-[5px] border-ink bg-black shadow-xl shadow-ink/20">
          <img src={image.src} alt={alt} loading={loading} className="h-full w-full object-cover" />
        </div>
      </div>
    );
  }

  if (kind === "image") {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        <img src={image.src} alt={alt} loading={loading} className="h-full w-full object-cover" />
      </div>
    );
  }

  // "site" and "page" → browser window
  return (
    <div className={`flex flex-col overflow-hidden bg-ink ${className}`}>
      <div className="flex shrink-0 items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        {label && (
          <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-1 text-[10px] text-white/60">{label}</span>
        )}
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-paper-2">
        {/* Placeholder — visible while a live screenshot loads or if it can't load */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,rgba(176,141,87,0.22),transparent_60%),linear-gradient(135deg,#F1ECE2,#E9E1D3)] p-6 text-center">
          <span className="font-serif text-3xl italic text-ink sm:text-4xl">{placeholder ?? alt}</span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted">Loading live preview…</span>
        </div>
        <SmartImg
          src={image.src}
          alt={alt}
          loading={loading}
          className={`absolute inset-0 h-full w-full object-cover text-transparent ${
            kind === "page" ? "object-top" : "object-center"
          } ${
            hoverScroll && kind === "page"
              ? "transition-[object-position] duration-[4000ms] ease-in-out group-hover:object-bottom"
              : "transition-transform duration-700 group-hover:scale-[1.03]"
          }`}
        />
      </div>
    </div>
  );
}
