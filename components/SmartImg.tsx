/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** An <img> that stays invisible until it has loaded, and removes itself
 *  if it fails — so the styled placeholder underneath shows instead. */
export default function SmartImg({ className = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  if (state === "failed") return null;
  return (
    <img
      ref={ref}
      {...props}
      alt={props.alt ?? ""}
      onLoad={() => setState("loaded")}
      onError={() => setState("failed")}
      className={`${className} transition-opacity duration-500 ${state === "loaded" ? "opacity-100" : "opacity-0"}`}
    />
  );
}
