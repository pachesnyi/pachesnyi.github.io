/**
 * Ornaments, drawn in a 100 × 100 box and hung from `hang`.
 *
 * House style: one plain silhouette, two materials at most, a few fine lines.
 * To add one, draw a silhouette (it gets a thin pale edge), then layer the
 * coloured parts on top. Pick one per tool with `ornament` in ai-tools.ts.
 */

type Tone = "garnet" | "brass" | "ivory" | "mist" | "spruce" | "ink" | "wine" | "sand";

interface Part {
  d: string;
  fill?: Tone;
  /** Draws a line instead of a filled shape. */
  stroke?: Tone;
  width?: number;
}

interface OrnamentArt {
  hang: [number, number];
  /** The colour that fills the screen when this tool is opened. Use one the ornament doesn't contain. */
  panel: Tone;
  /** Leave out for line-only ornaments. */
  silhouette?: string;
  parts: Part[];
}

const dot = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;

const ORCA =
  "M6 56C10 42 28 33 48 33C51 24 57 16 66 12C63 20 63 28 67 36C77 40 84 45 88 51C90 45 94 40 100 37C100 45 98 52 94 57C98 61 100 66 100 73C92 71 86 67 82 62C69 71 50 76 34 74C18 72 6 66 6 56Z";
const ORCA_FIN = "M37 68C43 75 45 84 41 93C32 88 27 79 28 69Z";

const FISH_BODY = "M8 48C17 35 35 30 50 36C59 40 65 44 70 49C61 59 48 65 33 63C21 61 13 56 8 48Z";
const FISH_FINS =
  "M66 49C74 40 83 24 97 19C91 32 90 41 92 50C95 63 93 79 83 94C81 78 75 63 66 49Z M32 34C39 21 52 16 65 20C60 26 58 32 58 41C50 36 42 33 32 34Z M38 62C41 73 48 81 59 85C56 77 56 68 59 59Z";

const BELL =
  "M50 16C36 17 31 32 30 48C29 62 23 70 15 77C38 81 62 81 85 77C77 70 71 62 70 48C69 32 64 17 50 16Z";
const BIRD =
  "M4 43C11 40 15 34 24 33C34 32 41 41 52 43C67 45 83 41 98 31C95 46 87 55 76 61C65 75 41 79 29 64C23 56 22 49 17 46C13 44 8 44 4 43Z";
const MOON = "M62 13C38 14 20 33 20 55C20 77 38 92 62 92C48 84 40 70 40 53C40 36 48 21 62 13Z";
const DROP = "M50 20C58 32 73 42 73 57C73 72 60 80 50 98C40 80 27 72 27 57C27 42 42 32 50 20Z";
const CAP = "M45 13L55 13L56 21L44 21Z";
const ACORN_NUT = "M28 44C28 66 40 80 50 92C60 80 72 66 72 44Z";
const ACORN_CAP = "M22 45C22 29 34 20 50 20C66 20 78 29 78 45C60 50 40 50 22 45Z";
const LEAF = "M49 20C34 34 22 56 21 84C38 76 50 54 49 20Z M51 20C66 34 78 56 79 84C62 76 50 54 51 20Z";
const PEAR =
  "M50 22C59 22 60 34 64 44C71 53 78 60 77 72C75 86 63 93 50 93C37 93 25 86 23 72C22 60 29 53 36 44C40 34 41 22 50 22Z";
const PEAR_LEAF = "M51 22C54 11 67 6 80 9C76 21 63 27 51 22Z";
const BAUBLE = dot(50, 56, 35);
const DROPLET = "M50 12C55 31 79 48 79 68C79 84 66 96 50 96C34 96 21 84 21 68C21 48 45 31 50 12Z";
const HOUSE_WALLS = "M20 48L50 24L80 48L80 91L20 91Z";
const HOUSE_ROOF = "M50 14L94 50L87 58L50 28L13 58L6 50Z";
const BOOK = "M20 18C20 15 22 14 24 14L78 14L78 90L24 90C22 90 20 89 20 86Z";
const WATCH = dot(50, 60, 33);
const WATCH_CROWN = "M45 19L55 19L55 29L45 29Z";

const STAR_POINTS = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 ? 10 : i % 4 ? 27 : 44;
  const a = (i * Math.PI) / 8 - Math.PI / 2;
  return [50 + r * Math.cos(a), 56 + r * Math.sin(a)].map((n) => Number(n.toFixed(1)));
});
const STAR = `M${STAR_POINTS.map((p) => p.join(" ")).join("L")}Z`;
const STAR_SHADE = STAR_POINTS.filter((_, i) => i % 2 === 0)
  .map((p, i) => `M50 56L${p.join(" ")}L${STAR_POINTS[i * 2 + 1].join(" ")}Z`)
  .join("");

const FLAKE = Array.from({ length: 6 }, (_, i) => {
  const point = (r: number, turn: number) => {
    const a = (i * Math.PI) / 3 - Math.PI / 2 + turn;
    return `${(50 + r * Math.cos(a)).toFixed(1)} ${(55 + r * Math.sin(a)).toFixed(1)}`;
  };
  return `M50 55L${point(40, 0)}M${point(33, 0.36)}L${point(23, 0)}L${point(33, -0.36)}M${point(20, 0.42)}L${point(12, 0)}L${point(20, -0.42)}`;
}).join("");

const art = {
  orca: {
    hang: [38, 34.5],
    panel: "garnet",
    silhouette: `${ORCA}${ORCA_FIN}`,
    parts: [
      { d: ORCA, fill: "ink" },
      { d: "M6.8 59.5C20 67 37 66 50 62C60 59 68 62 76 65.5C62 74 48 77 34 75.5C18 73.5 7.5 67.5 6.8 59.5Z", fill: "ivory" },
      { d: "M19 49C23 43 32 42 37 46C34 51 25 53 19 49Z", fill: "ivory" },
      { d: ORCA_FIN, fill: "ink" },
    ],
  },
  goldfish: {
    hang: [50, 18],
    panel: "wine",
    silhouette: `${FISH_BODY}${FISH_FINS}`,
    parts: [
      { d: FISH_FINS, fill: "sand" },
      { d: FISH_BODY, fill: "brass" },
      { d: "M30 38C35 45 35 54 30 61", stroke: "ivory" },
      { d: "M73 50C80 45 86 36 91 28M74 53C81 55 87 55 91 53M74 56C79 64 83 73 85 82", stroke: "brass", width: 1.2 },
      { d: dot(20, 46, 2), fill: "ink" },
    ],
  },
  droplet: {
    hang: [50, 12],
    panel: "spruce",
    silhouette: DROPLET,
    parts: [
      { d: DROPLET, fill: "ivory" },
      { d: "M50 12C55 31 79 48 79 68C79 84 66 96 50 96C62 88 67 78 66 66C65 48 53 32 50 12Z", fill: "mist" },
      { d: "M32 66C32 76 37 83 44 86", stroke: "garnet", width: 2 },
    ],
  },
  house: {
    hang: [50, 14],
    panel: "spruce",
    silhouette: `${HOUSE_WALLS}${HOUSE_ROOF}`,
    parts: [
      { d: HOUSE_WALLS, fill: "ivory" },
      { d: HOUSE_ROOF, fill: "garnet" },
      { d: "M42 91L42 72C42 61 58 61 58 72L58 91Z", fill: "wine" },
      { d: "M28 58L38 58L38 69L28 69ZM62 58L72 58L72 69L62 69Z", fill: "brass" },
      { d: dot(50, 48, 5), fill: "brass" },
    ],
  },
  book: {
    hang: [50, 14],
    panel: "spruce",
    silhouette: BOOK,
    parts: [
      { d: BOOK, fill: "garnet" },
      { d: "M20 18C20 15 22 14 24 14L31 14L31 90L24 90C22 90 20 89 20 86Z", fill: "wine" },
      { d: "M41 28L68 28L68 48L41 48Z", fill: "ivory" },
      { d: "M46 35L63 35M46 41L57 41", stroke: "wine", width: 1.6 },
      { d: "M60 90L60 66L69 66L69 90L64.5 84Z", fill: "brass" },
    ],
  },
  dots: {
    hang: [50, 12],
    panel: "spruce",
    silhouette: `${BAUBLE}${CAP}`,
    parts: [
      { d: BAUBLE, fill: "garnet" },
      {
        d: [
          [50, 56], [33, 47], [67, 47], [33, 66], [67, 66], [50, 37], [50, 76],
        ].map(([x, y]) => dot(x, y, 4.6)).join(""),
        fill: "ivory",
      },
      { d: CAP, fill: "brass" },
    ],
  },
  watch: {
    hang: [50, 7],
    panel: "wine",
    silhouette: `${WATCH}${WATCH_CROWN}`,
    parts: [
      { d: "M50 7a6 6 0 1 0 0.1 0", stroke: "brass", width: 3 },
      { d: WATCH_CROWN, fill: "brass" },
      { d: WATCH, fill: "brass" },
      { d: dot(50, 60, 25), fill: "ivory" },
      { d: "M50 60L50 44M50 60L61 66", stroke: "ink", width: 2.6 },
      { d: "M50 38L50 41M50 79L50 82M28 60L31 60M69 60L72 60", stroke: "garnet", width: 2 },
    ],
  },
  bell: {
    hang: [50, 16],
    panel: "spruce",
    silhouette: `${BELL}${dot(50, 83, 6)}`,
    parts: [
      { d: dot(50, 83, 6), fill: "brass" },
      { d: BELL, fill: "garnet" },
      { d: "M27 61C42 64 58 64 73 61M24 66C41 69.5 59 69.5 76 66", stroke: "ivory" },
    ],
  },
  bird: {
    hang: [46, 41],
    panel: "wine",
    silhouette: BIRD,
    parts: [
      { d: BIRD, fill: "ivory" },
      { d: "M40 50C52 48 66 52 76 61C61 68 46 64 40 50Z", fill: "mist" },
      { d: dot(23, 40, 1.5), fill: "ink" },
    ],
  },
  moon: {
    hang: [61, 13],
    panel: "garnet",
    silhouette: MOON,
    parts: [
      { d: MOON, fill: "brass" },
      { d: "M44 24C31 31 26 43 26 55C26 68 32 78 43 84", stroke: "ivory", width: 1.2 },
    ],
  },
  drop: {
    hang: [50, 13],
    panel: "spruce",
    silhouette: `${DROP}${CAP}`,
    parts: [
      { d: DROP, fill: "garnet" },
      { d: CAP, fill: "brass" },
      { d: "M29 50C42 54 58 54 71 50M29 64C42 68 58 68 71 64", stroke: "ivory" },
    ],
  },
  bauble: {
    hang: [50, 12],
    panel: "spruce",
    silhouette: `${BAUBLE}${CAP}`,
    parts: [
      { d: BAUBLE, fill: "mist" },
      { d: "M16 47C38 53 62 53 84 47C85.5 53 85.5 59 84 65C62 71 38 71 16 65C14.5 59 14.5 53 16 47Z", fill: "garnet" },
      { d: CAP, fill: "brass" },
    ],
  },
  acorn: {
    hang: [50, 20],
    panel: "garnet",
    silhouette: `${ACORN_NUT}${ACORN_CAP}`,
    parts: [
      { d: ACORN_NUT, fill: "brass" },
      { d: ACORN_CAP, fill: "wine" },
      { d: "M27 38C42 42 58 42 73 38M33 30C44 33 56 33 67 30", stroke: "sand", width: 1.2 },
    ],
  },
  snowflake: {
    hang: [50, 15],
    panel: "wine",
    parts: [{ d: FLAKE, stroke: "ivory", width: 2.6 }],
  },
  mistletoe: {
    hang: [50, 18],
    panel: "garnet",
    silhouette: LEAF,
    parts: [
      { d: LEAF, fill: "mist" },
      { d: "M46 32C38 46 30 62 25 78M54 32C62 46 70 62 75 78", stroke: "spruce", width: 1.2 },
      { d: `${dot(50, 34, 6)}${dot(44, 45, 6)}${dot(56, 45, 6)}`, fill: "ivory" },
    ],
  },
  pear: {
    hang: [50, 22],
    panel: "wine",
    silhouette: `${PEAR}${PEAR_LEAF}`,
    parts: [
      { d: PEAR, fill: "brass" },
      { d: "M64 44C71 53 78 60 77 72C75 86 63 93 50 93C64 84 68 64 64 44Z", fill: "sand" },
      { d: PEAR_LEAF, fill: "mist" },
    ],
  },
  star: {
    hang: [50, 12],
    panel: "garnet",
    silhouette: STAR,
    parts: [
      { d: STAR, fill: "ivory" },
      { d: STAR_SHADE, fill: "mist" },
    ],
  },
} satisfies Record<string, OrnamentArt>;

export type OrnamentName = keyof typeof art;
export const ornaments: Record<OrnamentName, OrnamentArt> = art;
