import type { Metadata } from "next";
import ServicesGrid from "@/components/ServicesGrid";
import SectionHeading, { Accent } from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { process } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "WordPress websites, web apps, mobile apps, backend, Odoo integration, UI/UX and logo design.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-24 sm:pt-40">
        <div className="container-x">
          <SectionHeading
            eyebrow="What I do"
            title={
              <>
                Services built around <Accent>your</Accent> business
              </>
            }
            text="From a restaurant website your guests can book from, to a full system that runs your shop — I design, build and launch it."
          />
          <ServicesGrid />
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How I work"
            title={
              <>
                From idea to <Accent>live</Accent> site
              </>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <span className="font-serif text-5xl italic text-accent">0{i + 1}</span>
                  <h3 className="mt-6 font-serif text-2xl font-medium italic">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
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
