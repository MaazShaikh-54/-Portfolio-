"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Where the cursor waits before the first click (% of the screenshot)
const START = { x: 86, y: 90 };

// Timing inside ONE step (0 -> 1):
//   0.00 - 0.50  cursor glides to the button
//   0.50 - 0.75  click (cursor presses, ripple grows)
//   0.70 - 1.00  next screen fades in
const MOVE_END = 0.5;
const CLICK_START = 0.5;
const CLICK_LENGTH = 0.25;
const FADE_START = 0.7;

// A step may leave out x/y (plain screenshot, no click): the cursor then hides.
const hasPoint = (step) => typeof step?.x === "number" && typeof step?.y === "number";

const clamp = (n) => Math.min(1, Math.max(0, n));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

// Dark card with a fake browser window that replays a recorded booking flow.
// The parent calls `ref.current.update(progress)` on every animation frame;
// this writes styles straight to the elements (no React re-render), which keeps it smooth.
const ProjectPreview = forwardRef(function ProjectPreview({ project }, ref) {
  const steps = project.recording ?? [];
  const frameRefs = useRef([]);
  const cursorRef = useRef(null);
  const pointerRef = useRef(null);
  const rippleRef = useRef(null);
  const captionRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const lastCaption = useRef(0);

  useImperativeHandle(ref, () => ({
    update(progress) {
      const total = steps.length;
      if (!total) return;

      const scaled = progress * total;
      const step = Math.min(total - 1, Math.floor(scaled));
      const t = progress >= 1 ? 1 : scaled - step;
      const isLast = step === total - 1;

      // 1. Cursor position: from the previous click to this step's button
      const to = hasPoint(steps[step]) ? steps[step] : null;
      cursorRef.current.style.opacity = to ? "1" : "0";
      const from = hasPoint(steps[step - 1]) ? steps[step - 1] : START;
      const target = to ?? from;
      const move = easeInOut(clamp(t / MOVE_END));
      const x = from.x + (target.x - from.x) * move;
      const y = from.y + (target.y - from.y) * move;
      cursorRef.current.style.transform = `translate3d(${x}%, ${y}%, 0)`;

      // 2. Click: press the cursor + expanding ripple
      const click = to ? clamp((t - CLICK_START) / CLICK_LENGTH) : 0;
      const pressed = click > 0 && click < 1 ? 1 - Math.sin(click * Math.PI) * 0.2 : 1;
      pointerRef.current.style.transform = `scale(${pressed})`;
      rippleRef.current.style.opacity = click > 0 && click < 1 ? String(1 - click) : "0";
      rippleRef.current.style.transform = `translate(-50%, -50%) scale(${0.3 + click * 1.4})`;

      // 3. Screens: current one fully visible, the next one fades in on top
      const fade = isLast ? 0 : clamp((t - FADE_START) / (1 - FADE_START));
      frameRefs.current.forEach((frame, i) => {
        if (!frame) return;
        frame.style.opacity = i <= step ? "1" : i === step + 1 ? String(fade) : "0";
      });

      // 4. Caption + progress bar
      const shownStep = fade >= 0.5 ? step + 1 : step;
      if (shownStep !== lastCaption.current) {
        lastCaption.current = shownStep;
        captionRef.current.textContent = steps[shownStep].label;
        counterRef.current.textContent = `${String(shownStep + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    },
  }));

  const host = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="bg-dots-dark overflow-hidden rounded-3xl border border-white/10 bg-surface p-4 shadow-2xl shadow-brand/15 md:p-6">
      {/* Card header, like "Built in isolation   [Learn more]" */}
      <div className="mb-4 flex items-center justify-between gap-3 md:mb-6">
        <h3 className="text-xl font-medium md:text-3xl">{project.name}</h3>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-white/40 px-3 py-1.5 text-sm transition-colors hover:border-brand hover:text-brand"
        >
          Live site <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      {/* Fake browser window */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-page">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-dot-red" />
          <span className="size-2.5 rounded-full bg-dot-yellow" />
          <span className="size-2.5 rounded-full bg-dot-green" />
          <span className="ml-2 truncate rounded-md bg-white/5 px-3 py-0.5 text-xs text-white/60">{host}</span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          {/* No screenshots yet: show a simple placeholder instead of an empty box */}
          {steps.length === 0 && (
            <div className="bg-grid-dark absolute inset-0 grid place-items-center p-6 text-center">
              <p className="font-hand text-3xl text-brand">{project.name}</p>
            </div>
          )}

          {steps.map((step, i) => (
            <div
              key={step.src}
              ref={(el) => (frameRefs.current[i] = el)}
              className="absolute inset-0 will-change-[opacity]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Image
                src={step.src}
                alt={`${project.name}: step ${i + 1}, ${step.label}`}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-top"
              />
            </div>
          ))}

          {/* Cursor layer: the whole layer moves, so % = % of the screenshot */}
          <div
            ref={cursorRef}
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(${START.x}%, ${START.y}%, 0)`,
              opacity: hasPoint(steps[0]) ? 1 : 0,
            }}
            aria-hidden="true"
          >
            <span ref={rippleRef} className="absolute top-0 left-0 size-12 rounded-full border-2 border-brand bg-brand/20 opacity-0" />
            <svg ref={pointerRef} viewBox="0 0 24 24" className="relative size-6 origin-top-left drop-shadow-md">
              <path d="M4 2.5 19.5 12l-7 1.6L9 20.5z" fill="white" stroke="black" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Step caption + progress (the left list has its own bar on large screens) */}
      <div className={`mt-3 flex items-center gap-3 text-sm ${steps.length ? "" : "hidden"}`}>
        <span ref={counterRef} className="font-mono text-brand">
          01 / {String(steps.length).padStart(2, "0")}
        </span>
        <span ref={captionRef} className="text-white/80">
          {steps[0]?.label}
        </span>
      </div>
      <div className="mt-2 h-0.5 overflow-hidden rounded bg-white/10 lg:hidden">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-brand will-change-transform" />
      </div>
    </div>
  );
});

export default ProjectPreview;
