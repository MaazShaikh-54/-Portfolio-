import { ArrowDown, Download } from "lucide-react";
import { site, links } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/common/SocialIcons";
import IdCard from "./IdCard";

export default function Hero() {
  return (
    <header className="bg-dots-dark relative overflow-hidden bg-page px-4 pb-20 md:px-8 md:pb-28">
      {/* Soft green glow behind everything (static, costs nothing) */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(46_230_107/0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        {/* TEXT */}
        <div className="motion-safe:animate-rise md:pt-16">
          <p className="font-hand text-2xl text-brand md:text-3xl">Hi, I&apos;m</p>

          <h1 className="mt-1 bg-linear-to-r from-brand to-sun bg-clip-text pb-1 text-5xl leading-[1.05] font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>

          <p className="mt-4 font-mono text-lg text-white/90 md:text-2xl">
            <span className="text-brand">&lt;</span>
            {site.role}
            <span className="text-brand"> /&gt;</span>
          </p>

          <p className="mt-5 max-w-lg leading-relaxed text-white/70 md:text-lg">
            I build reliable, user-friendly web and mobile apps, from the database to the last pixel.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={links.resume}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 font-semibold text-ink shadow-[4px_4px_0_0_var(--color-sun)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-sun)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Download className="size-4" aria-hidden="true" /> Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 font-semibold text-white transition-colors hover:border-brand hover:text-brand"
            >
              Let&apos;s talk
            </a>

            <span className="mx-1 hidden h-6 w-px bg-white/20 sm:block" aria-hidden="true" />

            <div className="flex gap-3">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="-m-1.5 p-1.5 text-white/80 transition-colors hover:text-brand">
                <LinkedinIcon className="size-7" />
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="-m-1.5 p-1.5 text-white/80 transition-colors hover:text-brand">
                <GithubIcon className="size-7" />
              </a>
            </div>
          </div>
        </div>

        {/* PHOTO: hanging ID card that flips */}
        <div className="order-first md:order-none md:-mt-10">
          <IdCard />
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-white/40 transition-colors hover:text-brand md:block"
      >
        <ArrowDown className="size-5 motion-safe:animate-bounce" />
      </a>
    </header>
  );
}
