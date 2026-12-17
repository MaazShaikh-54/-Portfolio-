// Shared layout for every page section, so the whole page lines up.
//
//   <Section id="about" variant="light" eyebrow="about" heading="A bit about me" intro="...">
//     ...content (right column on large screens)...
//   </Section>
//
// - variant "dark" | "light"  -> background + text colours
// - pattern                   -> optional paper pattern class, e.g. "bg-grid"
// - aside                     -> extra content under the heading (left column), e.g. a sticker

// The one width used by the navbar, hero and every section
export const CONTAINER = "mx-auto w-full max-w-6xl";

const variants = {
  dark: { band: "bg-page text-white", eyebrow: "text-brand", intro: "text-white/70" },
  light: { band: "bg-paper text-ink", eyebrow: "text-accent", intro: "text-ink-soft" },
};

export function SectionHeading({ eyebrow, heading, intro, variant = "dark", as: Tag = "h2" }) {
  const v = variants[variant];
  return (
    <div>
      {eyebrow && <p className={`font-hand text-2xl ${v.eyebrow}`}>&lt;{eyebrow} /&gt;</p>}
      <Tag className="mt-1 text-4xl leading-tight font-medium tracking-tight md:text-5xl">{heading}</Tag>
      {intro && <p className={`mt-4 max-w-md leading-relaxed md:text-lg ${v.intro}`}>{intro}</p>}
    </div>
  );
}

export default function Section({ id, variant = "dark", pattern = "", eyebrow, heading, intro, aside, className = "", children }) {
  return (
    <section id={id} className={`scroll-mt-20 px-4 py-20 md:px-8 md:py-28 ${variants[variant].band} ${pattern}`}>
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} variant={variant} />
          {aside}
        </div>
        <div className={`min-w-0 ${className}`}>{children}</div>
      </div>
    </section>
  );
}
