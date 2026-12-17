"use client";

import { useState } from "react";
import Image from "next/image";
import { RotateCw } from "lucide-react";
import { site, idCard } from "@/data/site";

// Barcode bars made from the ID number, so it is the same on every render
function Barcode({ code }) {
  const bars = [...code].flatMap((char, i) => {
    const n = char.charCodeAt(0);
    return [{ w: (n % 3) + 1, key: `${i}a` }, { w: ((n >> 2) % 2) + 1, key: `${i}b` }];
  });
  return (
    <div className="flex h-8 items-stretch gap-[2px]" aria-hidden="true">
      {bars.map((bar) => (
        <span key={bar.key} className="bg-ink" style={{ width: bar.w }} />
      ))}
    </div>
  );
}

// Shared look for both sides of the card
const face =
  "absolute inset-0 flex flex-col rounded-2xl border-2 border-ink bg-paper-card p-4 text-ink backface-hidden shadow-[8px_8px_0_0_var(--color-brand)]";

// The slot punched in the top of the card, where the clip goes through
const Slot = () => <span className="mx-auto mb-3 block h-2.5 w-14 shrink-0 rounded-full border-2 border-ink bg-page" aria-hidden="true" />;

export default function IdCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative mx-auto w-64 pt-28 sm:w-72 md:w-80">
      {/* Lanyard strap: runs up out of the section */}
      <div
        className="absolute bottom-[calc(100%-7.5rem)] left-1/2 h-[60vh] w-7 -translate-x-1/2 border-x-2 border-dashed border-ink/25 bg-[repeating-linear-gradient(180deg,var(--color-brand)_0_18px,#27cf5f_18px_20px)]"
        aria-hidden="true"
      />

      {/* Clip + card swing together from the top */}
      <div className="origin-top motion-safe:animate-swing">
        {/* Metal clip */}
        <div className="relative z-10 mx-auto -mb-5 h-9 w-12 rounded-md border-2 border-ink bg-linear-to-b from-zinc-200 to-zinc-400 shadow-md" aria-hidden="true">
          <span className="absolute top-1.5 left-1/2 h-2 w-6 -translate-x-1/2 rounded-full border-2 border-ink/60" />
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          aria-label={flipped ? "Flip ID card to the front" : "Flip ID card to see quick facts"}
          className="block w-full rounded-2xl text-left perspective-[1400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <div
            className={`relative aspect-[5/7] transition-transform duration-700 ease-[cubic-bezier(0.3,0.7,0.2,1)] transform-3d motion-reduce:transition-none ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            {/* FRONT */}
            <div className={face}>
              <Slot />
              <div className="mb-3 flex items-center justify-between">
                <span className="font-hand text-xl font-bold">
                  <span className="text-brand-deep">&lt;</span>Maaz<span className="text-brand-deep"> /&gt;</span>
                </span>
                <span className="rounded bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-ink uppercase">
                  On duty
                </span>
              </div>

              <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border-2 border-ink bg-paper">
                <Image
                  src="/images/hero-portrait.webp"
                  alt={`Photo of ${site.fullName}`}
                  fill
                  preload // first thing on screen: load it right away
                  sizes="(min-width: 768px) 290px, 230px"
                  className="object-cover object-top"
                />
              </div>

              <p className="mt-3 font-mono text-base leading-tight font-bold tracking-wide uppercase md:text-lg">{site.name}</p>
              <p className="font-mono text-[11px] tracking-wider text-ink-soft uppercase">
                {site.role} · {idCard.location}
              </p>

              <div className="mt-3 flex items-end justify-between">
                <div>
                  <Barcode code={idCard.idNumber} />
                  <p className="mt-1 font-mono text-[10px] tracking-widest">{idCard.idNumber}</p>
                </div>
                <span className="flex items-center gap-1 font-mono text-[10px] tracking-wider text-ink-soft uppercase">
                  Tap to flip <RotateCw className="size-3" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* BACK */}
            <div className={`${face} rotate-y-180`}>
              <Slot />
              <p className="font-mono text-sm font-bold tracking-widest uppercase">Quick facts</p>
              <div className="my-2 h-0.5 w-10 bg-brand" aria-hidden="true" />

              <dl className="flex flex-1 flex-col gap-3">
                {idCard.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] tracking-widest text-ink-soft uppercase">{fact.label}</dt>
                    <dd className="flex gap-2 text-sm leading-snug font-medium">
                      <span className="text-brand-deep" aria-hidden="true">—</span>
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-3 flex items-end justify-between">
                <Barcode code={idCard.idNumber} />
                <span className="font-mono text-[10px] tracking-wider text-ink-soft uppercase">← Tap to flip back</span>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
