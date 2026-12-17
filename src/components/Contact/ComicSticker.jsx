// Comic-style sticker: standing with arms folded, on a halftone starburst.
// Pure SVG (no image file), so it is tiny and stays sharp at any size.
// Colours come from the theme (globals.css) through CSS variables.

const INK = "#1d1d1b";
const SKIN = "#c68a62";
const SKIN_SHADE = "#a96f4b";
const HAIR = "#1a1614";
const SHIRT = "#fbeee6";
const STRIPE = "#efc3b0";
const PANTS = "#2b3245";

// Starburst points around the centre
const burst = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const r = i % 2 ? 98 : 120;
  return `${130 + Math.cos(angle) * r},${150 + Math.sin(angle) * r}`;
}).join(" ");

export default function ComicSticker({ className = "" }) {
  return (
    <svg viewBox="0 0 260 330" role="img" aria-label="Comic sticker of Maaz standing with arms folded, saying Let's talk!" className={className}>
      <defs>
        <pattern id="halftone" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.8" fill={INK} opacity="0.18" />
        </pattern>
        <pattern id="stripes" width="7" height="10" patternUnits="userSpaceOnUse">
          <rect width="7" height="10" fill={SHIRT} />
          <rect x="0" width="2.2" height="10" fill={STRIPE} />
        </pattern>
      </defs>

      {/* Sticker edge (white outline) + starburst */}
      <polygon points={burst} fill="white" stroke="white" strokeWidth="16" strokeLinejoin="round" />
      <polygon points={burst} fill="var(--color-sun)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <polygon points={burst} fill="url(#halftone)" />

      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* White outline around the figure so it "pops" off the burst */}
        <path
          d="M92 318 L92 262 L76 262 L70 170 Q72 150 100 146 L112 140 L112 132 Q88 120 90 92 Q88 58 130 54 Q172 58 170 92 Q172 120 148 132 L148 140 L160 146 Q188 150 190 170 L184 262 L168 262 L168 318 Z"
          fill="white"
          stroke="white"
          strokeWidth="14"
        />

        {/* Legs + shoes */}
        <rect x="96" y="250" width="30" height="66" rx="6" fill={PANTS} />
        <rect x="134" y="250" width="30" height="66" rx="6" fill={PANTS} />
        <ellipse cx="108" cy="318" rx="20" ry="7" fill={INK} />
        <ellipse cx="152" cy="318" rx="20" ry="7" fill={INK} />

        {/* Neck */}
        <rect x="117" y="124" width="26" height="26" fill={SKIN_SHADE} />

        {/* Shirt body */}
        <path d="M78 262 L72 172 Q74 152 102 148 L130 158 L158 148 Q186 152 188 172 L182 262 Z" fill="url(#stripes)" />
        {/* Collar */}
        <path d="M108 146 L130 160 L120 172 Z" fill={SHIRT} />
        <path d="M152 146 L130 160 L140 172 Z" fill={SHIRT} />

        {/* Upper arms (sleeves) */}
        <rect x="62" y="160" width="28" height="66" rx="13" fill="url(#stripes)" />
        <rect x="170" y="160" width="28" height="66" rx="13" fill="url(#stripes)" />

        {/* Folded forearms: back arm, then front arm on top */}
        <rect x="74" y="196" width="112" height="24" rx="12" fill="url(#stripes)" />
        <ellipse cx="178" cy="203" rx="11" ry="10" fill={SKIN} />
        <rect x="70" y="210" width="112" height="24" rx="12" fill="url(#stripes)" />
        <ellipse cx="80" cy="221" rx="11" ry="10" fill={SKIN} />

        {/* Ears */}
        <ellipse cx="96" cy="98" rx="7" ry="11" fill={SKIN} />
        <ellipse cx="164" cy="98" rx="7" ry="11" fill={SKIN} />

        {/* Face */}
        <path d="M98 88 Q98 60 130 58 Q162 60 162 88 L162 106 Q160 136 130 140 Q100 136 98 106 Z" fill={SKIN} />

        {/* Beard + moustache */}
        <path
          d="M98 96 Q100 112 110 112 Q120 106 130 108 Q140 106 150 112 Q160 112 162 96 L162 108 Q160 138 130 142 Q100 138 98 108 Z"
          fill={HAIR}
        />
        <path d="M114 111 Q130 103 146 111 Q138 115 130 113 Q122 115 114 111 Z" fill={HAIR} />
        {/* Mouth (small smile) */}
        <path d="M121 120 Q130 125 139 120" fill="none" stroke="#e6a59a" strokeWidth="3" />

        {/* Hair */}
        <path
          d="M94 90 Q88 60 106 50 Q112 38 130 42 Q146 36 156 48 Q172 54 166 90 Q160 74 150 70 Q140 76 128 68 Q116 76 106 70 Q98 76 94 90 Z"
          fill={HAIR}
        />

        {/* Eyebrows + eyes */}
        <path d="M107 82 Q114 77 122 81" fill="none" strokeWidth="4.5" />
        <path d="M138 81 Q146 77 153 82" fill="none" strokeWidth="4.5" />
        <ellipse cx="115" cy="92" rx="3.4" ry="3.8" fill={INK} stroke="none" />
        <ellipse cx="145" cy="92" rx="3.4" ry="3.8" fill={INK} stroke="none" />
        <circle cx="116.2" cy="90.6" r="1" fill="white" stroke="none" />
        <circle cx="146.2" cy="90.6" r="1" fill="white" stroke="none" />
        {/* Nose */}
        <path d="M130 92 Q127 102 131 104" fill="none" strokeWidth="2.5" />
      </g>

      {/* Speech bubble */}
      <g transform="rotate(-6 205 40)">
        <path d="M168 58 L160 76 L182 62 Z" fill="white" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <ellipse cx="205" cy="40" rx="52" ry="26" fill="white" stroke={INK} strokeWidth="3.5" />
        <text x="205" y="48" textAnchor="middle" fill={INK} fontSize="24" fontWeight="700" className="font-hand">
          Let&apos;s talk!
        </text>
      </g>
    </svg>
  );
}
