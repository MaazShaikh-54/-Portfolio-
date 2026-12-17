import { site, links } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/common/SocialIcons";

export default function Footer() {
  return (
    <div className="bg-page px-4 py-6 md:px-8">
      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-lg bg-linear-to-r from-brand to-sun p-2 font-semibold text-ink">
        <p className="text-sm">© {new Date().getFullYear()} {site.fullName}</p>
        <div className="flex gap-3">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="-m-1.5 p-1.5 transition-opacity hover:opacity-60">
            <LinkedinIcon className="size-5" />
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="-m-1.5 p-1.5 transition-opacity hover:opacity-60">
            <GithubIcon className="size-5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
