import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SectionHeading, { Accent } from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { SocialIcon } from "@/components/Icons";
import { profile, whatsappLink } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Giselle Georges for WordPress websites, web and mobile apps.",
};

export default function ContactPage() {
  const info = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone / WhatsApp", value: profile.phone, href: whatsappLink() },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Clock, label: "Response time", value: "Usually within 24 hours" },
  ];

  return (
    <section className="pt-32 pb-24 sm:pt-40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s build something <Accent>great</Accent>.
            </>
          }
          text="Tell me a little about your project — a new website, an app or help with an existing one — and I'll get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            {info.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="card flex items-center gap-4 p-5 transition hover:border-accent/60"
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-4 p-5">
                  {inner}
                </div>
              );
            })}

            <div className="card p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Find me online</p>
              <div className="mt-3 flex gap-2">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:border-accent hover:text-accent"
                  >
                    <SocialIcon name={s.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
