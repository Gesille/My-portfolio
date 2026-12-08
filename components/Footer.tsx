import Link from "next/link";
import { profile, whatsappLink } from "@/data/profile";
import { SocialIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="font-logo text-3xl font-bold tracking-wide">
            Gise<span className="text-accent">lle</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{profile.intro}</p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Pages</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["Work", "/work"],
              ["Services", "/services"],
              ["Resume", "/resume"],
              ["Contact", "/contact"],
            ].map(([n, h]) => (
              <li key={h}>
                <Link href={h} className="text-body transition hover:text-accent">
                  {n}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Contact</h4>
          <ul className="space-y-2 text-sm text-ink/80">
            <li>
              <a href={`mailto:${profile.email}`} className="transition hover:text-accent">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
                {profile.phone}
              </a>
            </li>
            <li>{profile.location}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink/80 transition hover:border-accent hover:text-accent"
              >
                <SocialIcon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span>Designed & built by Giselle in Antigua 🇦🇬</span>
        </div>
      </div>
    </footer>
  );
}
