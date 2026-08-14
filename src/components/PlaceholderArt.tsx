import { cn } from "@/lib/utils";

const PALETTES = [
  ["#0E4B43", "#1B7A6B"],
  ["#146357", "#D9A441"],
  ["#08211E", "#146357"],
  ["#9C4126", "#D9A441"],
  ["#0C2E29", "#B5502E"],
];

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

function motifFor(tag: string): "waves" | "peaks" | "arches" | "palm" {
  if (/beach|bay|coast|ocean|surf|lagoon/.test(tag)) return "waves";
  if (/hill|tea|valley|estate|mountain|gap/.test(tag)) return "peaks";
  if (/fort|heritage|colonial|tudor|city|skyline|lobby/.test(tag)) return "arches";
  return "palm";
}

export function PlaceholderArt({
  tag,
  label,
  className,
}: {
  tag: string;
  label?: string;
  className?: string;
}) {
  const idx = hash(tag) % PALETTES.length;
  const [c1, c2] = PALETTES[idx];
  const motif = motifFor(tag);
  const gid = `g-${hash(tag)}`;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      role="img"
      aria-label={label ? `Illustration for ${label}` : "Destination illustration"}
    >
      <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#${gid})`} />
        <circle cx="335" cy="55" r="26" fill="#F3F5F0" opacity="0.85" />

        {motif === "waves" && (
          <g fill="none" stroke="#F3F5F0" strokeOpacity="0.55" strokeWidth="6">
            <path d="M-10 190 Q 40 165 90 190 T 190 190 T 290 190 T 410 190" />
            <path d="M-10 215 Q 40 190 90 215 T 190 215 T 290 215 T 410 215" strokeOpacity="0.35" />
          </g>
        )}
        {motif === "peaks" && (
          <g fill="#F3F5F0" opacity="0.5">
            <path d="M-10 220 L70 120 L130 190 L190 90 L260 220 Z" />
            <path d="M150 220 L230 140 L310 220 Z" opacity="0.7" />
          </g>
        )}
        {motif === "arches" && (
          <g fill="none" stroke="#F3F5F0" strokeOpacity="0.55" strokeWidth="5">
            <path d="M40 220 V150 a30 30 0 0 1 60 0 V220" />
            <path d="M140 220 V140 a35 35 0 0 1 70 0 V220" />
            <path d="M250 220 V160 a25 25 0 0 1 50 0 V220" />
          </g>
        )}
        {motif === "palm" && (
          <g fill="none" stroke="#F3F5F0" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round">
            <path d="M120 220 V120" />
            <path d="M120 130 Q 80 100 55 115" />
            <path d="M120 130 Q 160 95 190 112" />
            <path d="M120 122 Q 90 80 100 55" />
            <path d="M120 122 Q 150 85 145 58" />
          </g>
        )}
        <rect x="0" y="200" width="400" height="60" fill="#08211E" opacity="0.25" />
      </svg>
    </div>
  );
}
