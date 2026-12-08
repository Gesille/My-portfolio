"use client";

import { useState } from "react";
import { ArrowUpRight, Monitor, RotateCw, Smartphone, Tablet } from "lucide-react";
import { liveShot } from "@/data/projects";
import SmartImg from "./SmartImg";

const devices = [
  { id: "desktop", label: "Desktop", icon: Monitor, width: "100%" },
  { id: "tablet", label: "Tablet", icon: Tablet, width: "820px" },
  { id: "mobile", label: "Mobile", icon: Smartphone, width: "390px" },
] as const;

/** The whole website, live and scrollable, inside a browser frame. */
export default function LiveSite({ url, title, embed = true }: { url: string; title: string; embed?: boolean }) {
  const [device, setDevice] = useState<(typeof devices)[number]["id"]>("desktop");
  const [mode, setMode] = useState<"live" | "shot">(embed ? "live" : "shot");
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const host = new URL(url).hostname;
  const width = devices.find((d) => d.id === device)!.width;

  return (
    <div>
      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex border border-line bg-card p-1">
          {(["live", "shot"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition ${
                mode === m ? "bg-ink text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {m === "live" ? "Live website" : "Screenshot"}
            </button>
          ))}
        </div>
        <div className="hidden items-center gap-1 border border-line bg-card p-1 md:flex">
          {devices.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setDevice(id)}
              aria-label={label}
              title={label}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium transition ${
                device === id ? "bg-accent text-paper" : "text-muted hover:text-ink"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stage */}
      <div className="flex justify-center border border-line bg-paper-2 p-3 sm:p-6">
        <div
          className="w-full overflow-hidden border border-ink/10 bg-ink shadow-2xl shadow-ink/15 transition-[max-width] duration-500"
          style={{ maxWidth: width }}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mx-3 flex-1 truncate rounded-md bg-white/10 px-3 py-1 text-center text-[11px] text-white/60">
              {host}
            </span>
            {mode === "live" && (
              <button
                onClick={() => {
                  setLoaded(false);
                  setReloadKey((k) => k + 1);
                }}
                aria-label="Reload"
                className="text-white/50 transition hover:text-white"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            )}
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Open in new tab" className="ml-2 text-white/50 transition hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative h-[78vh] min-h-[520px] bg-white">
            {mode === "live" ? (
              <>
                {!loaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-paper-2 text-center">
                    <span className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-accent" />
                    <span className="font-serif text-2xl italic text-ink">{title}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted">Loading the live website…</span>
                  </div>
                )}
                <iframe
                  key={reloadKey}
                  src={url}
                  title={`${title} — live website`}
                  loading="lazy"
                  onLoad={() => setLoaded(true)}
                  className="h-full w-full border-0"
                />
              </>
            ) : (
              <div className="h-full overflow-y-auto">
                <div className="relative min-h-full">
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                    Loading screenshot…
                  </div>
                  <SmartImg
                    src={liveShot(url, 1280, 4000)}
                    alt={`${title} full page`}
                    className="relative block w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        Scroll inside the window to explore the whole site. Not loading?{" "}
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-2 hover:underline">
          Open it in a new tab
        </a>{" "}
        or switch to Screenshot.
      </p>
    </div>
  );
}
