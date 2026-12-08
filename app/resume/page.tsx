import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import SectionHeading, { Accent } from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { profile } from "@/data/profile";
import { education, experience, skillGroups } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, education and skills of Giselle Georges, software engineer in Antigua.",
};

export default function ResumePage() {
  const facts = [
    { label: "Experience", value: `${profile.yearsExperience}+ years` },
    { label: "Location", value: profile.location },
    { label: "Languages", value: profile.languages },
    { label: "Freelance", value: "Available" },
  ];

  return (
    <>
      {/* About */}
      <section className="pt-32 pb-20 sm:pt-40">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <div className="absolute -inset-3 border border-gold/50" />
              <div className="absolute -bottom-3 -right-3 z-10 h-6 w-6 bg-accent" />
              <div className="relative h-full w-full overflow-hidden">
              <Image
                src={profile.photoAlt}
                alt={profile.name}
                fill
                sizes="(min-width:1024px) 380px, 90vw"
                className="object-cover"
                style={{ objectPosition: "center 25%" }}
              />
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="About me"
              title={
                <>
                  Hello, I&apos;m <Accent>{profile.firstName}</Accent>
                </>
              }
            />
            <Reveal className="-mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="card px-5 py-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{f.label}</p>
                  <p className="mt-1 font-medium">{f.value}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Download className="h-4 w-4" /> Download full CV
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-line bg-paper-2 py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Where I&apos;ve <Accent>worked</Accent>
                </>
              }
            />
          </div>
          <ol className="relative border-l border-line">
            {experience.map((e, i) => (
              <Reveal key={e.title + e.period} delay={i * 0.05} className="pb-12 last:pb-0">
                <li className="relative pl-8">
                  <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper-2" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{e.period}</span>
                  <h3 className="mt-2 font-serif text-2xl font-medium italic">{e.title}</h3>
                  <p className="text-sm text-muted">{e.org}</p>
                  <p className="mt-3 leading-relaxed text-ink/75">{e.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-line py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Skills"
            title={
              <>
                My <Accent>toolkit</Accent>
              </>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 0.06}>
                <div className="card h-full p-7">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{g.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-xl border border-line px-3.5 py-2 text-sm transition hover:border-accent hover:text-accent"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-line bg-paper-2 py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Education"
            title={
              <>
                Learning &amp; <Accent>certificates</Accent>
              </>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={(i % 3) * 0.06}>
                <div className="card h-full p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{e.period}</span>
                  <h3 className="mt-3 font-serif text-xl font-medium italic leading-snug">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted">{e.org}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
