import { services } from "@/data/services";
import { ServiceIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => (
        <Reveal key={s.title} delay={(i % 4) * 0.06}>
          <div className="group card relative h-full overflow-hidden p-7 transition duration-500 hover:border-accent/60">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition duration-500 group-hover:bg-accent/20" />
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent ring-1 ring-accent/20">
              <ServiceIcon name={s.icon} />
            </span>
            <h3 className="mt-6 font-serif text-2xl font-medium italic transition-colors group-hover:text-accent">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {s.stack.map((t) => (
                <span key={t} className="chip !text-[11px]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
