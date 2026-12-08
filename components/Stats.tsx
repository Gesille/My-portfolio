import { profile } from "@/data/profile";
import { allTech, projects, wordpressProjects } from "@/data/projects";

/** Every number here is calculated from your data, so it is always true. */
export default function Stats() {
  const live = projects.filter((p) => p.status === "live").length;
  const stats = [
    { value: `${profile.yearsExperience}+`, label: "Years Experience" },
    { value: projects.length, label: "Projects" },
    { value: wordpressProjects.length, label: "WordPress Sites" },
    { value: live, label: "Live in Production" },
    { value: `${allTech.length}+`, label: "Technologies" },
  ];

  return (
    <section className="border-y border-gold/25 bg-paper">
      <div className="grid grid-cols-2 divide-gold/25 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center gap-1 px-3 py-10 text-center ${
              i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <span className="font-serif text-4xl italic text-ink lg:text-5xl">{s.value}</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-body/60">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
