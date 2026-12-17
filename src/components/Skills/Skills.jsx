import { Circle, Ellipsis, File, Files, Folder, ArrowDownToLine, Parentheses, Braces, Square } from "lucide-react";
import * as simpleIcons from "simple-icons"; // brand logos (only used on the server, nothing is sent to the browser)
import Section from "@/components/common/Section";
import { skills, toolIcons } from "@/data/site";

const toolbarIcons = [File, Files, Folder, ArrowDownToLine, Parentheses, Braces];
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "rotate-1", "-rotate-2"];

// ---------- Left side: comic sticker tiles ----------
function ToolTile({ tool, index }) {
  const brand = tool.icon ? simpleIcons[tool.icon] : null;
  const color = brand ? `#${brand.hex}` : "var(--color-sun)";

  return (
    <li
      title={tool.name}
      style={{ "--brand": color }}
      className={`group grid size-12 place-items-center rounded-xl border-2 border-ink bg-paper-card text-ink shadow-[3px_3px_0_0_var(--color-brand)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none sm:size-14 ${tilts[index % tilts.length]}`}
    >
      {brand ? (
        // Outline look: the logo shape is drawn as a stroke, then fills with its brand colour on hover
        <svg viewBox="0 0 24 24" className="size-7 sm:size-8" role="img" aria-label={tool.name}>
          <path
            d={brand.path}
            className="fill-transparent stroke-current transition-[fill] duration-200 group-hover:fill-(--brand)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <span className="font-mono text-sm font-black tracking-tight transition-colors group-hover:text-[#ff9900]" aria-label={tool.name}>
          {tool.text}
        </span>
      )}
    </li>
  );
}

function ToolWall() {
  return (
    <ul className="mt-10 flex max-w-md flex-wrap gap-3 sm:gap-4" aria-label="Tools I use">
      {toolIcons.map((tool, i) => (
        <ToolTile key={tool.name} tool={tool} index={i} />
      ))}
    </ul>
  );
}

// ---------- Right side: Skills.json editor ----------
const item = (entry) => (typeof entry === "string" ? { name: entry, learning: false } : entry);

// Every line of the file. Each line gets its own row, so its number stays next to it even when it wraps.
function buildLines() {
  return [
    { type: "comment", text: "// dimmed = currently learning" },
    { type: "brace", text: "{" },
    ...skills.map((group, i) => ({ type: "group", group, last: i === skills.length - 1 })),
    { type: "brace", text: "}" },
  ];
}

function CodeLine({ line }) {
  if (line.type === "comment") return <span className="text-white/35 italic">{line.text}</span>;
  if (line.type === "brace") return <span className="text-white/60">{line.text}</span>;

  const { group, last } = line;
  const entries = group.items.map(item);
  const punct = "text-white/60";

  return (
    // Phones: key on its own line, items below. Larger screens: key and items side by side.
    <div className="flex min-w-0 flex-col pl-3 sm:flex-row sm:pl-5">
      <span className="shrink-0 whitespace-pre">
        <span className="text-brand">&quot;{group.key}&quot;</span>
        <span className={punct}>: </span>
      </span>

      {/* Array items wrap as whole words and line up under the first item */}
      <span className="flex flex-wrap gap-x-2 pl-4 sm:pl-0">
        {entries.map((entry, i) => (
          <span key={entry.name} className="min-w-0 break-words sm:whitespace-nowrap">
            {i === 0 && <span className={punct}>[</span>}
            <span className={entry.learning ? "text-sun/45 italic" : "text-sun"}>&quot;{entry.name}&quot;</span>
            <span className={punct}>{i < entries.length - 1 ? "," : `]${last ? "" : ","}`}</span>
          </span>
        ))}
      </span>
    </div>
  );
}

export default function Skills() {
  const lines = buildLines();

  return (
    <Section
      id="skills"
      variant="dark"
      eyebrow="skills"
      heading="My toolbox"
      intro="The languages, frameworks and tools I use to ship things every day."
      aside={<ToolWall />}
    >
      <div className="rounded-lg border-[1.25px] border-editor-border bg-editor p-1.5 shadow-xl shadow-brand/20">
        {/* Window title bar */}
        <div className="mb-0.5 flex items-center justify-between rounded-t-lg bg-editor-bar" aria-hidden="true">
          <div className="mx-2 flex gap-1.5 md:p-3">
            <Circle className="size-3 fill-dot-red text-dot-red" />
            <Circle className="size-3 fill-dot-yellow text-dot-yellow" />
            <Circle className="size-3 fill-dot-green text-dot-green" />
          </div>
          <p className="text-white md:text-lg">Skills.json</p>
          <Ellipsis className="mx-2 size-7 text-white" />
        </div>

        {/* Toolbar */}
        <div className="mb-0.5 flex items-center justify-between bg-editor-border/60 p-1" aria-hidden="true">
          <div className="mx-2 flex gap-2">
            {toolbarIcons.map((Icon, i) => (
              <Icon key={i} className="size-4 text-white" />
            ))}
          </div>
          <div className="mx-2 flex gap-2">
            <Square className="size-4 text-white" />
            <Ellipsis className="size-4 text-white" />
          </div>
        </div>

        {/* Code */}
        <div className="py-3 font-mono text-[13px] leading-7 md:text-sm md:leading-8">
          {lines.map((line, i) => (
            <div key={i} className="grid grid-cols-[2rem_minmax(0,1fr)] pr-3 hover:bg-white/[0.03] sm:grid-cols-[2.75rem_minmax(0,1fr)]">
              <span className="pr-3 text-right text-white/30 select-none sm:pr-4" aria-hidden="true">
                {i + 1}
              </span>
              <CodeLine line={line} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
