import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categoryLabels, coverImage, type Project } from "@/data/projects";
import ProjectFrame from "./ProjectFrame";
import StatusBadge from "./StatusBadge";

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const cover = coverImage(project);
  const host = project.url ? new URL(project.url).hostname.replace("www.", "") : project.title;
  const href = `/work/${project.slug}`;

  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-ink/5">
      <Link href={href} className="block" aria-label={`Open ${project.title}`}>
        {cover ? (
          <ProjectFrame image={cover} label={host} placeholder={project.title} hoverScroll className={large ? "aspect-[16/11]" : "aspect-[16/10]"} />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center bg-paper-2 font-serif text-3xl italic text-muted">
            {project.title}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {project.client ?? categoryLabels[project.category]}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="font-serif text-2xl font-medium italic leading-snug text-ink sm:text-[1.75rem]">
          <Link href={href} className="transition hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {project.tech.length > 5 && <span className="chip text-muted">+{project.tech.length - 5}</span>}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 text-sm font-semibold">
          <Link href={href} className="inline-flex items-center gap-1.5 text-ink transition hover:text-accent">
            View full project <ArrowRight className="h-4 w-4" />
          </Link>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted transition hover:text-accent"
            >
              {project.status === "live" ? "Visit site" : "Open preview"}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
