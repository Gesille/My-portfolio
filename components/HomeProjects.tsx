import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredApps, wordpressProjects } from "@/data/projects";
import { logoDesigns } from "@/data/logos";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading, { Accent } from "./SectionHeading";
import { SiWordpress } from "./Icons";

export default function HomeProjects() {
  return (
    <>
      {/* WORDPRESS */}
      <section id="wordpress" className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="WordPress work"
            title={
              <>
                Websites for <Accent>Antigua&apos;s</Accent> restaurants &amp; businesses
              </>
            }
            text="Restaurant, hospitality and corporate websites built in WordPress — with booking, online ordering, menus and forms, and easy for each client to update."
            action={
              <Link href="/work?filter=wordpress" className="btn-ghost shrink-0">
                <SiWordpress className="h-4 w-4" /> All WordPress projects
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {wordpressProjects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <ProjectCard project={p} large />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPS */}
      <section className="border-t border-line bg-paper-2 py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Web & mobile apps"
            title={
              <>
                Full-stack systems in <Accent>real</Accent> use
              </>
            }
            text="Dashboards, platforms and mobile apps — built end-to-end, from database to interface."
            action={
              <Link href="/work" className="btn-ghost shrink-0">
                View all work <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredApps.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOGO DESIGN */}
      {logoDesigns[0] && (
        <section className="border-t border-line py-24 lg:py-28">
          <div className="container-x grid items-center gap-12 md:grid-cols-2">
            <Reveal className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-3 border border-gold/40" />
              <div className="absolute -bottom-3 -right-3 z-10 h-6 w-6 bg-accent" />
              <div className="relative grid grid-cols-2 gap-px bg-line">
                {logoDesigns[0].images.slice(0, 4).map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt={`${logoDesigns[0].name} logo`} className="aspect-square bg-white object-contain p-5" />
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="eyebrow">Logo design</span>
              <h2 className="mt-4 font-serif text-[2.6rem] font-medium italic leading-[1.05] text-ink sm:text-6xl">
                Brands with <Accent>character</Accent>
              </h2>
              <span className="rule mt-6" />
              <p className="mt-6 text-lg leading-relaxed text-body">
                Logos and brand identities designed for real businesses — like the {logoDesigns[0].name} mark for{" "}
                {logoDesigns[0].client}, built to work on signage, menus and social media.
              </p>
              <Link href="/work?filter=logo" className="btn-ghost mt-8">
                See logo designs <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
