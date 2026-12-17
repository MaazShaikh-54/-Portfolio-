"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CONTAINER, SectionHeading } from "@/components/common/Section";
import { projects } from "@/data/site";
import ProjectPreview from "./ProjectPreview";
import useScrollProgress from "./useScrollProgress";

// How much scrolling each project takes: a little per recorded step
const trackHeight = (project) => `${80 + (project.recording?.length ?? 1) * 38}vh`;

// Short invite under a project's description, e.g. "sign up to explore more" (optional: "note" in site.js)
function ProjectNote({ note }) {
  if (!note) return null;
  return (
    <p className="flex max-w-md items-start gap-2 rounded-lg border border-dashed border-sun/40 bg-sun/5 px-3 py-2 text-sm leading-relaxed text-sun/90">
      <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{note}</span>
    </p>
  );
}

function StackChips({ stack }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech} className="rounded-full border border-brand/40 bg-brand/10 px-2.5 py-0.5 text-xs font-medium text-brand">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ViewLink({ url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-md border border-white/50 px-3 py-1.5 text-sm transition-colors hover:border-brand hover:text-brand"
    >
      View project <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const trackRefs = useRef([]);
  const previewRefs = useRef([]);
  const barRefs = useRef([]);

  // Runs on every animation frame while scrolling: write styles directly (no re-render)
  const onFrame = useCallback((progressList) => {
    let current = 0;
    progressList.forEach((p, i) => {
      previewRefs.current[i]?.update(p);
      if (barRefs.current[i]) barRefs.current[i].style.transform = `scaleX(${p})`;
      if (p > 0) current = i;
    });
    setActive(current); // React ignores this when the value didn't change
  }, []);

  useScrollProgress(sectionRef, trackRefs, onFrame);

  // Clicking a title on the left jumps to that project's animation
  const goTo = (i) => {
    const track = trackRefs.current[i];
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.15 + 2;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section id="projects" className="scroll-mt-20 bg-page px-4 py-20 text-white md:px-8 md:py-28">
      <div ref={sectionRef} className={`${CONTAINER} lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        {/* LEFT: stays in place until the project list ends */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="projects" heading="Things I've built, start to finish" />

          {/* Accordion list (large screens) */}
          <ol className="mt-10 hidden border-b border-white/15 lg:block">
            {projects.map((project, i) => {
              const open = active === i;
              return (
                <li key={project.name} className="relative border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-expanded={open}
                    className={`w-full py-5 text-left text-2xl transition-colors ${open ? "text-white" : "text-white/50 hover:text-white/80"}`}
                  >
                    {project.name}
                  </button>

                  {/* grid-rows trick: smooth open/close without measuring heights */}
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-4 pb-6">
                        <StackChips stack={project.stack} />
                        <p className="max-w-md leading-relaxed text-white/75">{project.description}</p>
                        <ProjectNote note={project.note} />
                        <div>
                          <ViewLink url={project.url} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scroll progress, drawn on the line under the item */}
                  <div className="absolute -bottom-px left-0 h-0.5 w-full overflow-hidden" aria-hidden="true">
                    <div ref={(el) => (barRefs.current[i] = el)} className="h-full origin-left scale-x-0 bg-brand will-change-transform" />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* RIGHT: one tall "track" per project; the card sticks while its animation plays */}
        <div className="mt-10 lg:mt-0">
          {projects.map((project, i) => (
            <div key={project.name} ref={(el) => (trackRefs.current[i] = el)} style={{ height: trackHeight(project) }} className="relative">
              {/* Title + details above the card on phones/tablets */}
              <div className="mb-5 flex flex-col gap-3 lg:hidden">
                <h3 className="text-2xl font-medium">{project.name}</h3>
                <StackChips stack={project.stack} />
                <p className="leading-relaxed text-white/75">{project.description}</p>
                <ProjectNote note={project.note} />
                <div>
                  <ViewLink url={project.url} />
                </div>
              </div>

              <div className="sticky top-20 lg:top-24">
                <ProjectPreview ref={(el) => (previewRefs.current[i] = el)} project={project} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
