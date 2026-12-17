"use client";

import { useEffect } from "react";

// Calls `onFrame(progressList)` with how far the page has scrolled through each "track"
// element (0 = track just reached the top area, 1 = finished).
//
// Why it stays smooth and light on CPU:
// - The shown progress glides towards the real scroll position (easing),
//   so fast scrolls or mouse-wheel jumps don't look jerky.
// - Work happens only inside requestAnimationFrame (once per screen refresh),
//   and the loop stops as soon as the motion has settled.
// - Nothing runs while the section is off-screen (IntersectionObserver).

const EASE = 0.14; // 0..1, lower = smoother but slower to catch up

export default function useScrollProgress(sectionRef, trackRefs, onFrame) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = trackRefs.current.map(() => 0);
    let target = [...shown];
    let rafId = 0;
    let listening = false;

    const measure = () => {
      const vh = window.innerHeight;
      target = trackRefs.current.map((track) => {
        if (!track) return 0;
        const rect = track.getBoundingClientRect();
        const distance = rect.height - vh * 0.8; // how much scrolling the track takes
        const p = (vh * 0.15 - rect.top) / Math.max(distance, 1);
        return Math.min(1, Math.max(0, p));
      });
    };

    const tick = () => {
      let moving = false;
      shown = shown.map((value, i) => {
        const diff = target[i] - value;
        if (reduceMotion || Math.abs(diff) < 0.0005) return target[i];
        moving = true;
        return value + diff * EASE;
      });
      onFrame(shown);
      rafId = moving ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      measure();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      onScroll();
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      // Snap to the final position so nothing is left half-way when coming back
      measure();
      shown = [...target];
      onFrame(shown);
    };

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(section);
    onScroll(); // correct state on load (e.g. page refreshed mid-section)

    return () => {
      observer.disconnect();
      stop();
      cancelAnimationFrame(rafId);
    };
  }, [sectionRef, trackRefs, onFrame]);
}
