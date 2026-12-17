import { GraduationCap, Award, ArrowUpRight, FileText } from "lucide-react";
import { CONTAINER, SectionHeading } from "@/components/common/Section";
import { site, education, certifications, publication, learningNow } from "@/data/site";

// ---------- Board decorations ----------
function Pin({ color = "bg-accent" }) {
  return (
    <span
      className={`absolute -top-2.5 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full border-2 border-ink ${color} shadow-[2px_3px_0_0_rgb(0_0_0/0.25)]`}
      aria-hidden="true"
    >
      <span className="absolute top-0.5 left-1 size-1.5 rounded-full bg-white/70" />
    </span>
  );
}

function Tape({ className = "" }) {
  return <span className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 bg-sun/60 shadow-sm ${className}`} aria-hidden="true" />;
}

// Every pinned item: slight tilt, straightens + lifts on hover
const pinned =
  "relative min-w-0 rounded-xl border-2 border-ink shadow-[5px_5px_0_0_rgb(0_0_0/0.18)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none";

// Accent colour per certificate card (cycles if you add more)
const certColors = ["bg-sun", "bg-brand", "bg-react"];
const certTilts = ["rotate-[1.5deg]", "-rotate-[2deg]", "rotate-[2deg]"];

function CredentialLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-brand-deep underline-offset-4 hover:underline"
    >
      {children} <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

// 10 little boxes, filled up to the CGPA (8.33 -> 8 full boxes + one a third full)
function GradeMeter({ value, scale }) {
  return (
    <div className="flex flex-wrap gap-1" role="img" aria-label={`${value} out of ${scale}`}>
      {Array.from({ length: scale }, (_, i) => {
        const fill = Math.min(1, Math.max(0, value - i));
        return (
          <span key={i} className="relative h-4 w-3.5 overflow-hidden rounded-[3px] border-2 border-ink bg-paper sm:w-4">
            <span className="absolute inset-y-0 left-0 bg-brand" style={{ width: `${fill * 100}%` }} />
          </span>
        );
      })}
    </div>
  );
}

function ReportCard() {
  const rows = [
    ["Student", site.fullName],
    ["Programme", education.degree],
    ["Institution", `${education.school}, ${education.place}`],
    ["Year of passing", education.date],
  ];

  return (
    <article className={`${pinned} -rotate-[1.5deg] flex flex-col bg-paper-card p-5 sm:col-span-2 md:p-6 lg:row-span-2`}>
      <Pin />

      {/* Header with double rules, like a printed report card */}
      <header className="flex items-center gap-3 border-y-4 border-double border-ink py-2">
        <GraduationCap className="size-8 shrink-0 text-brand-deep" aria-hidden="true" />
        <div className="min-w-0">
          <h3 className="font-mono text-base font-bold tracking-[0.15em] uppercase sm:text-lg md:text-xl md:tracking-[0.2em]">Progress Report</h3>
          <p className="font-mono text-[10px] leading-snug tracking-widest text-ink-soft uppercase">{education.school}</p>
        </div>
      </header>

      {/* Details table */}
      <dl className="mt-4 overflow-hidden rounded-md border-2 border-ink text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid border-b-2 border-ink last:border-b-0 sm:grid-cols-[9rem_1fr]">
            <dt className="border-b-2 border-ink bg-paper px-3 py-1.5 font-mono sm:border-r-2 sm:border-b-0 sm:py-2 text-[11px] tracking-wider text-ink-soft uppercase">{label}</dt>
            <dd className="px-3 py-2 font-medium">{value}</dd>
          </div>
        ))}

        {/* CGPA row */}
        <div className="grid border-t-2 border-ink sm:grid-cols-[9rem_1fr]">
          <dt className="border-b-2 border-ink bg-paper px-3 py-1.5 font-mono sm:border-r-2 sm:border-b-0 sm:py-2 text-[11px] tracking-wider text-ink-soft uppercase">CGPA</dt>
          <dd className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2">
            <span className="text-2xl font-black">
              {education.cgpa}
              <span className="text-sm font-medium text-ink-soft"> / {education.scale}</span>
            </span>
            <GradeMeter value={education.cgpa} scale={education.scale} />
          </dd>
        </div>
      </dl>

      {/* Remarks in blue pen + result stamp */}
      <div className="relative mt-5 flex flex-1 items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-ink-soft uppercase">Remarks</p>
          <p className="font-hand text-2xl leading-tight text-pen">{education.remark}</p>
        </div>

        <div className="inline-flex shrink-0 -rotate-12 flex-col items-center rounded-lg border-[3px] border-accent px-3 py-1.5 text-accent opacity-90">
          <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase">Graduated</span>
          <span className="text-lg font-black tracking-wide uppercase">{education.result}</span>
        </div>
      </div>
    </article>
  );
}

export default function Education() {
  return (
    <section id="education" className="bg-dots scroll-mt-20 overflow-x-clip bg-paper px-4 py-20 text-ink md:px-8 md:py-28">
      <div className={CONTAINER}>
        {/* Heading + "currently learning" sticky note */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <SectionHeading
            variant="light"
            eyebrow="education"
            heading="Learning, pinned up"
            intro="My degree, certifications and a published paper, pinned to the board."
          />

          <div className={`${pinned} w-56 shrink-0 rotate-[3deg] self-start bg-brand p-4 md:mr-6`}>
            <Pin color="bg-sun" />
            <p className="font-hand text-2xl font-bold">Currently learning</p>
            <ul className="mt-1 font-hand text-xl leading-snug">
              {learningNow.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <span className="size-3.5 rounded-sm border-2 border-ink" aria-hidden="true" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The board */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Degree: school-style report card */}
          <ReportCard />

          {/* Certifications */}
          {certifications.map((cert, i) => (
            <article key={cert.name} className={`${pinned} ${certTilts[i % certTilts.length]} flex flex-col overflow-visible bg-paper-card`}>
              <Tape className={i % 2 ? "rotate-[4deg]" : "-rotate-[3deg]"} />
              <div className={`flex items-center gap-2 rounded-t-[10px] border-b-2 border-ink px-4 pt-5 pb-3 ${certColors[i % certColors.length]}`}>
                <Award className="size-5" aria-hidden="true" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">{cert.issuer}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="leading-snug font-semibold">{cert.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {cert.detail} · {cert.date}
                </p>
                <CredentialLink href={cert.url}>View credential</CredentialLink>
              </div>
            </article>
          ))}

          {/* Published paper: yellow sticky note */}
          <article className={`${pinned} -rotate-[2.5deg] flex flex-col bg-sun p-5`}>
            <Pin color="bg-brand" />
            <FileText className="size-6" aria-hidden="true" />
            <p className="mt-2 font-hand text-3xl leading-none font-bold">Published!</p>
            <h3 className="mt-2 leading-snug font-semibold">{publication.title}</h3>
            <p className="mt-1 text-sm text-ink/70">{publication.venue}</p>
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-bold underline-offset-4 hover:underline"
            >
              Read the paper <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
