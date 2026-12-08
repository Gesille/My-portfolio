/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { categoryLabels, getProject, neighbours, projects } from "@/data/projects";
import LiveSite from "@/components/LiveSite";
import Gallery from "@/components/Gallery";
import StatusBadge from "@/components/StatusBadge";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

const statusText = { live: "Live", staging: "Staging preview", building: "In progress" };

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const number = String(projects.indexOf(project) + 1).padStart(2, "0");
  const { prev, next } = neighbours(project.slug);
  const images = project.images ?? [];
  const main = images[0];
  const links = project.links ?? (project.url ? [{ label: "Visit site", url: project.url, type: "live" as const }] : []);

  const facts = [
    project.client && { label: "Client", value: project.client },
    { label: "Category", value: categoryLabels[project.category] },
    project.status && { label: "Status", value: statusText[project.status] },
    project.year && { label: "Year", value: project.year },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-36">
        <div className="container-x">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <span className="font-serif text-7xl italic leading-none text-gold/40 sm:text-8xl">{number}</span>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="eyebrow">{categoryLabels[project.category]}</span>
                <StatusBadge status={project.status} />
              </div>
              <h1 className="mt-4 font-serif text-5xl font-medium italic leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
              <span className="rule mt-7" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-body">{project.summary}</p>
              {links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {links.map((l) => (
                    <a
                      key={l.url + l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={l.type === "github" ? "btn-ghost" : "btn-primary"}
                    >
                      {l.type === "github" ? <FaGithub className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* The website / main visual */}
      <section className="pb-20">
        <div className="container-x">
          <Reveal>
            {project.url ? (
              <LiveSite url={project.url} title={project.title} embed={project.embed !== false} />
            ) : main ? (
              <div className="border border-line bg-paper-2 p-3 sm:p-6">
                {main.kind === "page" || main.kind === "site" ? (
                  <div className="mx-auto max-w-5xl overflow-hidden border border-ink/10 bg-ink shadow-2xl shadow-ink/15">
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="mx-3 flex-1 truncate rounded-md bg-white/10 px-3 py-1 text-center text-[11px] text-white/60">
                        {project.title}
                      </span>
                      {main.kind === "page" && <span className="text-[10px] uppercase tracking-widest text-white/40">scroll ↕</span>}
                    </div>
                    <div className={main.kind === "page" ? "h-[78vh] overflow-y-auto bg-white" : "bg-white"}>
                      <img src={main.src} alt={main.alt ?? project.title} className="block w-full" />
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center bg-white">
                    <img src={main.src} alt={main.alt ?? project.title} className="max-h-[75vh] object-contain" />
                  </div>
                )}
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      {/* Details */}
      <section className="border-t border-line bg-paper-2 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <span className="eyebrow">The project</span>
            <h2 className="mt-4 font-serif text-4xl font-medium italic text-ink sm:text-5xl">
              What I <span className="text-accent">built</span>
            </h2>
            <span className="rule mt-6" />
            <ul className="mt-8 space-y-5">
              {project.highlights.map((h, i) => (
                <li key={h} className="flex gap-5 border-b border-line pb-5 last:border-0">
                  <span className="font-serif text-2xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-1 text-[17px] leading-relaxed text-body">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-7 lg:sticky lg:top-28">
              <dl className="divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4 py-3.5 first:pt-0">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                    <dd className="text-right text-sm font-medium text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted">Built with</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full">
                  {project.status === "live" ? "Visit live site" : "Open preview site"} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      {images.length > 1 && (
        <section className="border-t border-line py-20">
          <div className="container-x">
            <Reveal>
              <span className="eyebrow">Gallery</span>
              <h2 className="mt-4 font-serif text-4xl font-medium italic text-ink">
                Screens &amp; <span className="text-accent">details</span>
              </h2>
              <span className="rule mt-6 mb-10" />
            </Reveal>
            <Gallery items={images} title={project.title} />
          </div>
        </section>
      )}

      {/* Prev / next */}
      <nav className="border-t border-line">
        <div className="container-x grid sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-2 border-line py-10 sm:border-r sm:pr-8">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-1" /> Previous project
            </span>
            <span className="font-serif text-2xl italic text-ink transition group-hover:text-accent sm:text-3xl">{prev.title}</span>
          </Link>
          <Link href={`/work/${next.slug}`} className="group flex flex-col items-end gap-2 border-t border-line py-10 text-right sm:border-t-0 sm:pl-8">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted">
              Next project <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
            <span className="font-serif text-2xl italic text-ink transition group-hover:text-accent sm:text-3xl">{next.title}</span>
          </Link>
        </div>
      </nav>

      <CTA />
    </>
  );
}
