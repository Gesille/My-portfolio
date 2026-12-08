import type { Project } from "@/data/projects";

const styles = {
  live: { label: "Live", cls: "text-sea ring-sea/40", dot: "bg-sea" },
  staging: { label: "Staging preview", cls: "text-gold ring-gold/30", dot: "bg-gold" },
  building: { label: "In progress", cls: "text-muted ring-line", dot: "bg-muted" },
};

export default function StatusBadge({ status }: { status?: Project["status"] }) {
  if (!status) return null;
  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot} ${status === "live" ? "animate-pulse" : ""}`} />
      {s.label}
    </span>
  );
}
