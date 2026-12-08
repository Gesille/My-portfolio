import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Your editorial heading: small spaced label, Bodoni italic title, burgundy rule. */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  center?: boolean;
  action?: ReactNode;
}) {
  return (
    <Reveal
      className={`mb-12 flex flex-col gap-6 md:mb-16 ${
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={`max-w-2xl ${center ? "flex flex-col items-center" : ""}`}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-4 font-serif text-[2.6rem] font-medium italic leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h2>
        <span className="rule mt-6" />
        {text && <p className="mt-6 text-lg leading-relaxed text-body">{text}</p>}
      </div>
      {action}
    </Reveal>
  );
}

/** Burgundy accent word inside headings */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-accent">{children}</span>;
}
