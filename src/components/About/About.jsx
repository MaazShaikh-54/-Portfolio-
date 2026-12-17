import Section from "@/components/common/Section";
import { about } from "@/data/site";

// Light section styled like a dot-grid notebook page with spiral rings.
export default function About() {
  return (
    <Section
      id="about"
      variant="light"
      eyebrow="about"
      heading="A bit about me"
      intro="Developer by trade, problem-solver by habit."
    >
      <div className="relative rounded-2xl bg-paper-card bg-dots py-8 pr-6 pl-16 shadow-xl shadow-ink/10 md:py-10 md:pr-10 md:pl-20">
        {/* Spiral rings + margin line (decoration only) */}
        <div className="bg-rings absolute top-6 bottom-6 left-3 w-6" aria-hidden="true" />
        <div className="absolute top-4 bottom-4 left-12 w-px bg-ink/60" aria-hidden="true" />
        <div className="absolute top-6 right-6 left-10 h-px bg-ink/60" aria-hidden="true" />

        <p className="md:text-justify tracking-tight md:text-lg">{about}</p>
      </div>
    </Section>
  );
}
