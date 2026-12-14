import type { StackGlyph } from "@/lib/home";

/* Line glyphs for the Stack cards: 24px grid, 1.5px strokes in currentColor, one red accent each. */
const GLYPHS: Record<StackGlyph, React.ReactNode> = {
  arch: (
    <>
      <rect className="acc" x="9" y="3" width="6" height="6" rx="1.5" />
      <path d="M12 9v4M12 13H5.5v3.5M12 13h6.5v3.5" />
      <circle cx="5.5" cy="19" r="2.5" />
      <circle cx="18.5" cy="19" r="2.5" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 5.5h3" />
      <path className="acc" d="M9.5 11.5h5M9.5 14.5h3" />
    </>
  ),
  web: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2" />
      <path d="M2.5 8.5h19" />
      <path className="acc" d="M9.5 12 7 14.25l2.5 2.25M14.5 12l2.5 2.25-2.5 2.25" />
    </>
  ),
  data: (
    <>
      <ellipse className="acc" cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13" />
      <path d="M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 19h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.7 4.7 4.7 0 0 0 7 19z" />
      <path className="acc" d="M12 16.5v-5M9.8 13.7 12 11.5l2.2 2.2" />
    </>
  ),
  games: (
    <>
      <path d="M7 8h10a4 4 0 0 1 3.9 4.9l-.9 3.8a2.3 2.3 0 0 1-3.9 1.1L14 16h-4l-2.1 1.8A2.3 2.3 0 0 1 4 16.7l-.9-3.8A4 4 0 0 1 7 8z" />
      <path d="M7.5 11v3M6 12.5h3" />
      <path className="acc" d="M15.5 11.25h.01M17.5 13.25h.01" strokeWidth={2.4} />
    </>
  ),
  ai: (
    <>
      <path className="acc" d="M11 3.5l1.7 4.8 4.8 1.7-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7z" />
      <path d="M18 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </>
  ),
};

export function StackGlyphIcon({ g }: { g: StackGlyph }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[g]}
    </svg>
  );
}

/* A small network for the AI card: faint edges everywhere, one path lit in red with a pulse running along it. */
const LAYERS = [
  [40, 80, 120],
  [24, 64, 104, 144],
  [40, 80, 120],
  [80],
];
const XS = [24, 112, 200, 284];
const LIT = [1, 1, 1, 0]; // node index lit in each layer

export function StackNetwork() {
  const edges: { d: string; lit: boolean }[] = [];
  for (let l = 0; l < LAYERS.length - 1; l++) {
    LAYERS[l].forEach((y1, i) =>
      LAYERS[l + 1].forEach((y2, j) =>
        edges.push({ d: `M${XS[l]} ${y1}L${XS[l + 1]} ${y2}`, lit: i === LIT[l] && j === LIT[l + 1] }),
      ),
    );
  }
  const litPath = LIT.map((n, l) => `${l ? "L" : "M"}${XS[l]} ${LAYERS[l][n]}`).join("");

  return (
    <svg className="sk-net" viewBox="0 0 308 168" fill="none" aria-hidden="true">
      {edges.filter((e) => !e.lit).map((e) => (
        <path key={e.d} d={e.d} className="e" />
      ))}
      <path d={litPath} className="lit" />
      <path d={litPath} className="pulse" pathLength={100} />
      {LAYERS.map((col, l) =>
        col.map((y, i) => {
          const on = i === LIT[l];
          const out = l === LAYERS.length - 1;
          return <circle key={`${l}-${i}`} cx={XS[l]} cy={y} r={out ? 7 : 4.5} className={on ? "n on" : "n"} />;
        }),
      )}
    </svg>
  );
}
