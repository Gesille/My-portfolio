const items = [
  "WordPress", "Elementor", "Next.js", "React", "TypeScript", "Node.js", "Flutter",
  "React Native", "MongoDB", "Odoo ERP", "Tailwind CSS", "Figma", "Stripe", "SQL Server",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-t border-gold/25 bg-paper-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="animate-marquee flex w-max gap-3 py-5 text-[11px] uppercase tracking-[0.25em] text-body/70">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap transition-colors hover:text-accent">
            {t}
            <span className="text-gold">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
