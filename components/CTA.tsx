import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { profile, whatsappLink } from "@/data/profile";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="bg-paper py-24">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden bg-ink px-7 py-16 text-paper sm:px-14 lg:py-20">
            {/* gold frame inset, echoing the portrait */}
            <div className="pointer-events-none absolute inset-4 border border-gold/30" />
            <div className="pointer-events-none absolute -bottom-3 -right-3 h-10 w-10 bg-accent" />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-gold">Have a project in mind?</p>
                <h2 className="mt-5 font-serif text-4xl font-medium italic leading-[1.05] sm:text-6xl">
                  Let&apos;s build <span className="text-[#e7a3a8]">something great</span> together.
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between bg-accent px-6 py-4 text-sm font-semibold tracking-wide transition hover:bg-accent-dark"
                >
                  Start a project <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between border border-paper/25 px-6 py-4 text-sm font-semibold tracking-wide transition hover:border-gold hover:text-gold"
                >
                  WhatsApp {profile.phone} <FaWhatsapp className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
