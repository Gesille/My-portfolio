import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import HomeProjects from "@/components/HomeProjects";
import ServicesGrid from "@/components/ServicesGrid";
import SectionHeading, { Accent } from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <HomeProjects />
      <section className="border-t border-line py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                What I can <Accent>build</Accent> for you
              </>
            }
            action={
              <Link href="/services" className="btn-ghost shrink-0">
                All services <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <ServicesGrid limit={4} />
        </div>
      </section>
      <CTA />
    </>
  );
}
