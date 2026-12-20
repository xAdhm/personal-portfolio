// Tatreez: Palestinian cross-stitch. Each "#" in a motif is one X stitch on the grid.

type Motif = readonly string[];

/** Eight-pointed star, the most common tatreez motif. */
export const star: Motif = [
  "......#......",
  ".....###.....",
  ".#...###...#.",
  ".##...#...##.",
  "..##.....##..",
  "......#......",
  "###..###..###",
  "......#......",
  "..##.....##..",
  ".##...#...##.",
  ".#...###...#.",
  ".....###.....",
  "......#......",
];

/** Border: a chain of diamonds between two stitched rails. One tile repeats sideways. */
const band: Motif = [
  "######",
  "......",
  "...#..",
  "..#.#.",
  ".#...#",
  "#..#..",
  ".#...#",
  "..#.#.",
  "...#..",
  "......",
  "######",
];

function stitches(motif: Motif, cell: number, offset = 0) {
  const inset = cell * 0.18;
  let d = "";
  motif.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c !== "#") return;
      const l = offset + x * cell + inset;
      const t = offset + y * cell + inset;
      const r = offset + (x + 1) * cell - inset;
      const b = offset + (y + 1) * cell - inset;
      d += `M${l} ${t}L${r} ${b}M${r} ${t}L${l} ${b}`;
    });
  });
  return d;
}

/** CSS background-image of a motif. Colours must be literal: data URIs can't read CSS vars. */
function stitchUrl(motif: Motif, cell: number, color: string, pad = 0) {
  const w = (motif[0].length + pad * 2) * cell;
  const h = (motif.length + pad * 2) * cell;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${stitches(
    motif,
    cell,
    pad * cell,
  )}" stroke="${color}" stroke-width="${cell / 4.5}" stroke-linecap="round" fill="none"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const thread = {
  maroon: "#a3203a",
  white: "rgba(238,240,244,0.22)",
  dim: "rgba(238,240,244,0.07)",
};

export function Stitch({ motif = star, cell = 3, className = "" }: { motif?: Motif; cell?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={motif[0].length * cell}
      height={motif.length * cell}
      viewBox={`0 0 ${motif[0].length * cell} ${motif.length * cell}`}
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={cell / 4.5}
      strokeLinecap="round"
    >
      <path d={stitches(motif, cell)} />
    </svg>
  );
}

/** A horizontal embroidered border. */
export function StitchBand({ color = thread.maroon, cell = 3, className = "" }: { color?: string; cell?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`w-full bg-repeat-x ${className}`}
      style={{ height: band.length * cell, backgroundImage: stitchUrl(band, cell, color) }}
    />
  );
}

/** A field of scattered stars, for filling a panel. */
export function StitchField({ color = thread.dim, cell = 3, className = "" }: { color?: string; cell?: number; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ backgroundImage: stitchUrl(star, cell, color, 3) }}
    />
  );
}
