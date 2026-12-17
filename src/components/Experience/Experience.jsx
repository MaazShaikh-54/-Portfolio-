import { MapPin, ArrowUpRight } from "lucide-react";
import Section from "@/components/common/Section";
import { experience } from "@/data/site";

// Sticker colours + tilts for the stat cards (cycle if there are more)
const statStyles = [
  "bg-brand -rotate-2",
  "bg-sun rotate-2",
  "bg-paper-card rotate-1",
  "bg-react -rotate-1",
];

function StatCards({ stats = [] }) {
  if (!stats.length) return null;
  return (
    <ul className="mt-10 grid max-w-md grid-cols-2 gap-4 sm:gap-5">
      {stats.map((stat, i) => (
        <li
          key={stat.label}
          className={`rounded-xl border-2 border-ink p-4 text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none ${statStyles[i % statStyles.length]}`}
        >
          <p className="text-3xl leading-none font-black tracking-tight md:text-4xl">{stat.value}</p>
          <p className="mt-2 text-sm leading-snug font-medium">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <Section
      id="work"
      variant="light"
      eyebrow="experience"
      heading="Where I've worked"
      intro="Building and shipping production web and mobile apps for real clients."
      aside={<StatCards stats={experience[0]?.stats} />}
    >
      <div className="flex flex-col gap-12">
        {experience.map((job) => (
          <article key={job.title + job.date}>
            {/* Role + dates */}
            <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-2xl font-semibold md:text-3xl">{job.title}</h3>
              <p className="rounded-full border-2 border-ink bg-brand px-3 py-0.5 font-mono text-xs font-bold whitespace-nowrap text-ink">
                {job.date}
              </p>
            </header>

            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
              <a
                href={job.company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-brand-deep underline-offset-4 hover:underline"
              >
                {job.company.name} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-1 text-sm">
                <MapPin className="size-4" aria-hidden="true" /> {job.location}
              </span>
            </p>

            {/* Tech stack */}
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
              {job.stack.map((tech) => (
                <li key={tech} className="rounded-md border border-ink/25 bg-paper-card px-2 py-0.5 font-mono text-xs text-ink">
                  {tech}
                </li>
              ))}
            </ul>

            {/* What I built: numbered timeline */}
            <ol className="relative mt-8 flex flex-col gap-6 before:absolute before:top-2 before:bottom-2 before:left-[13px] before:w-0.5 before:bg-accent/50">
              {job.highlights.map((h, i) => (
                <li key={h.project} className="relative grid grid-cols-[28px_1fr] gap-4">
                  <span
                    className="relative z-10 grid size-7 place-items-center rounded-full border-2 border-accent bg-paper font-mono text-xs font-bold text-accent"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-semibold md:text-lg">{h.project}</h4>
                    <p className="mt-1 leading-relaxed text-ink-soft">{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Section>
  );
}
