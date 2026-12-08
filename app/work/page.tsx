import type { Metadata } from "next";
import WorkSlider, { type Filter } from "@/components/WorkSlider";
import SectionHeading, { Accent } from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Work",
  description: "WordPress websites, web & mobile apps, desktop software, UI/UX and logo design by Giselle Georges.",
};

const valid: Filter[] = ["wordpress", "web", "desktop", "design", "logo"];

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter } = await searchParams;
  const initial: Filter = filter && valid.includes(filter as Filter) ? (filter as Filter) : "all";

  return (
    <>
      <section className="pt-32 pb-24 sm:pt-40">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Portfolio"
            title={
              <>
                My <Accent>Projects</Accent>
              </>
            }
            text="WordPress websites for businesses in Antigua, full-stack web and mobile apps, desktop software, UI/UX and logo design."
          />
          <WorkSlider key={initial} initial={initial} />
        </div>
      </section>
      <CTA />
    </>
  );
}
