/**
 * Ornaments, drawn in a 100 × 100 box and hung from `hang`.
 *
 * House style: one plain silhouette, two materials at most, a few fine lines.
 * To add one, draw a silhouette (it gets a thin pale edge), then layer the
 * coloured parts on top. Pick one per tool with `ornament` in ai-tools.ts.
 */

type Tone = "garnet" | "brass" | "ivory" | "mist" | "spruce" | "ink" | "wine" | "sand" | "frost" | "lake";

interface Part {
  d: string;
  fill?: Tone;
  /** Draws a line instead of a filled shape. */
  stroke?: Tone;
  width?: number;
}

interface OrnamentArt {
  /** Where the thread is tied. Leave out for things that stand on the ground. */
  hang?: [number, number];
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

// Drawn after the products' own logos, in the tree's colours.
const ORB = dot(50, 56, 36);
const TILE = "M29 16L71 16C82 16 88 22 88 33L88 75C88 86 82 92 71 92L29 92C18 92 12 86 12 75L12 33C12 22 18 16 29 16Z";
const TILE_BARS = "M24.8 32.8L52.0 32.8M38.0 41.6L65.2 41.6M30.4 50.4L57.6 50.4M20.4 59.2L47.6 59.2M30.4 68.0L57.6 68.0M51.2 76.8L67.2 76.8";
const TILE_BAR_TAILS = "M24.8 32.8L62.4 32.8M38.0 41.6L75.6 41.6M30.4 50.4L68.0 50.4M20.4 59.2L58.0 59.2M30.4 68.0L68.0 68.0M51.2 76.8L77.6 76.8";
const SPIRAL = "M69.1 35.8L62.9 32.1L56.1 30.1L49.2 29.9L42.5 31.4L36.5 34.5L31.7 39.0L28.1 44.4L26.1 50.5L25.7 56.7L26.9 62.7L29.5 68.1L33.3 72.6L38.0 75.9L43.3 77.8L48.8 78.4L54.1 77.5L58.9 75.4L62.9 72.2L65.9 68.1L67.8 63.6L68.4 58.8L67.7 54.2L66.0 50.1L63.3 46.6L60.0 44.0L56.2 42.3L52.2 41.8L48.4 42.2L44.9 43.6L42.0 45.8L39.8 48.5L38.5 51.6L38.0 54.7L38.4 57.8L39.5 60.5L41.2 62.7L43.3 64.3L45.6 65.3L48.0 65.5L50.2 65.2L52.1 64.3L53.5 63.0L54.5 61.4L54.9 59.9L54.8 58.3L54.2 57.1L53.4 56.2L52.2 55.8";
const CUBE = "M9.4 22.4L14.1 18.1L76 13.4L90.8 24.6L90.8 91.2L27.8 95.8L10.5 75Z";
const CUBE_FACES = "M27.8 35.4L86.1 31.4L86.1 86.5L27.8 90.4ZM18.4 21.7L74.6 17.7L83.2 25.3L27.8 29.2Z";
const CUBE_N = "M35.7 45.4L47.2 44.4L65.9 70.6L65.9 47.6L61.2 46.5L61.2 43.6L77.4 42.2L77.4 45.1L72.8 46.9L72.8 80.7L66.6 81.4L44.7 51.2L44.7 76.4L50.1 77.5L50.1 80.4L35 81.4L35 78.6L39.3 76.8L39.3 49.4L35.7 48.3Z";
const DOT_BODY =
  "M50 34C64 34 73 42 73 53C85 56 91 66 89 78C87 90 75 95 62 90C54 95 41 95 34 90C21 95 10 87 11 75C12 65 19 58 28 56C27 42 37 34 50 34Z";
const DOT_BERET =
  "M19 44C14 30 32 18 53 17C72 16 86 23 84 33C82 41 64 41 49 43C36 45 23 52 19 44Z";
const TOWER = "M19.1 31.5L30.3 25L40.9 31.3L40.9 19.1L52.1 12.5L63.7 19.1L63.7 25.4L69.3 22.4L80.9 29L80.9 77.2L47.9 96.4L19.1 79.6Z";
const TOWER_LIGHT = "M21.5 33.7L28.2 37.4L28.2 50.2L37.9 56L38.7 43.5L47 48.3L47 93.3L21.5 78.6ZM43.3 21.1L51.7 25.9L51.7 37.1L43.3 32.3ZM60.4 31L68.8 35.8L68.8 47L60.4 42.2Z";
const TOWER_TOPS = "M22.4 32.3L30.3 27.6L37 31.4L29 36.1ZM44.1 19.7L52.1 15.1L60.5 19.9L52.5 24.5ZM61.2 29.6L69.3 24.9L77.6 29.8L69.6 34.4ZM39.5 42.1L47.5 37.5L55.9 42.3L47.9 46.9ZM30.6 50.1L37.1 46.4L37.1 53.8ZM59.1 43.2L67.9 48.4L58.6 53.7Z";
const GIFT_BOX =
  "M22 33L77 33C80 33 82 35 82 38L82 91C82 94 80 96 77 96L36 96C33 96 31 94 31 91L31 88C31 85 29 83 26 83L22 83C19 83 17 81 17 78L17 38C17 35 19 33 22 33Z";
const GIFT_BOW =
  "M50 33C42 16 24 10 21 20C18 30 36 34 50 33Z M50 33C58 16 76 10 79 20C82 30 64 34 50 33Z";
const ARCH_OUTER = "M14.8 79.8L14.8 65.8A35.4 35.4 0 0 1 85.5 65.8L85.5 79.8";
const ARCH_MIDDLE = "M14.8 79.8L14.8 68.3A27.5 27.5 0 0 1 69.7 68.3L69.7 79.8";
const ARCH_INNER = "M14.8 79.8L14.8 68.3A19.6 19.6 0 0 1 53.9 68.3L53.9 79.8";
const RESEND_R = "M55.3 30.48c9.11 0 14.53 5.42 14.53 12.61 0 7.19 -5.42 12.61 -14.53 12.61h-4.6L73.57 77.52H57.41L40 60.98c-1.25 -1.15 -1.82 -2.49 -1.82 -3.64 0 -1.63 1.15 -3.07 3.36 -3.69l8.97 -2.4c3.4 -0.91 5.75 -3.55 5.75 -7 0 -4.22 -3.45 -6.67 -7.72 -6.67H26.53V30.48H55.3Z";
const PIN = "M13 55L13 83C13 88 17 92 22 92L50 92A37 37 0 1 0 13 55Z";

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

const PRESENT_BOX = "M9 47L91 47L91 97C91 98 90 99 89 99L11 99C10 99 9 98 9 97Z";
const PRESENT_LID = "M6 34L94 34C95 34 96 35 96 36L96 49L4 49L4 36C4 35 5 34 6 34Z";
const PRESENT_PAPER = "M17.0 55.8L17.7 58.3L20.2 59.0L17.7 59.7L17.0 62.2L16.3 59.7L13.8 59.0L16.3 58.3ZM31.0 64.8L31.7 67.3L34.2 68.0L31.7 68.7L31.0 71.2L30.3 68.7L27.8 68.0L30.3 67.3ZM17.0 75.8L17.7 78.3L20.2 79.0L17.7 79.7L17.0 82.2L16.3 79.7L13.8 79.0L16.3 78.3ZM31.0 86.8L31.7 89.3L34.2 90.0L31.7 90.7L31.0 93.2L30.3 90.7L27.8 90.0L30.3 89.3ZM69.0 55.8L69.7 58.3L72.2 59.0L69.7 59.7L69.0 62.2L68.3 59.7L65.8 59.0L68.3 58.3ZM83.0 64.8L83.7 67.3L86.2 68.0L83.7 68.7L83.0 71.2L82.3 68.7L79.8 68.0L82.3 67.3ZM69.0 77.8L69.7 80.3L72.2 81.0L69.7 81.7L69.0 84.2L68.3 81.7L65.8 81.0L68.3 80.3ZM83.0 87.8L83.7 90.3L86.2 91.0L83.7 91.7L83.0 94.2L82.3 91.7L79.8 91.0L82.3 90.3Z";
/** Two big loops, two small ones above them, and the tails. */
const PRESENT_LOOPS =
  "M50 33C38 12 12 4 9 18C6 31 32 36 50 33Z M50 33C62 12 88 4 91 18C94 31 68 36 50 33Z";
const PRESENT_TOP_LOOPS =
  "M50 32C36 22 31 3 41 2C50 1 52 18 50 32Z M50 32C64 22 69 3 59 2C50 1 48 18 50 32Z";
const PRESENT_TAILS =
  "M49 32C42 40 34 46 23 52L31 53L33 61C42 54 50 45 53 34Z M51 32C58 40 66 46 77 52L69 53L67 61C58 54 50 45 47 34Z";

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
  orb: {
    hang: [50, 20],
    panel: "garnet",
    silhouette: ORB,
    parts: [
      { d: ORB, fill: "frost" },
      { d: "M78 34C92 52 88 82 62 90C50 93 40 91 33 88C52 84 46 62 58 52C66 45 76 46 78 34Z", fill: "lake" },
      { d: "M22 58C21 42 32 29 47 27", stroke: "ivory", width: 3.4 },
    ],
  },
  bars: {
    hang: [50, 16],
    panel: "spruce",
    silhouette: TILE,
    parts: [
      { d: TILE, fill: "wine" },
      { d: TILE_BAR_TAILS, stroke: "garnet", width: 6 },
      { d: TILE_BARS, stroke: "ivory", width: 6 },
    ],
  },
  spiral: {
    hang: [50, 13],
    panel: "garnet",
    silhouette: `${ORB}${CAP}`,
    parts: [
      { d: CAP, fill: "sand" },
      { d: ORB, fill: "brass" },
      { d: SPIRAL, stroke: "ink", width: 7 },
    ],
  },
  cube: {
    hang: [50, 15],
    panel: "garnet",
    silhouette: CUBE,
    parts: [
      { d: CUBE, fill: "ink" },
      { d: CUBE_FACES, fill: "ivory" },
      { d: CUBE_N, fill: "ink" },
    ],
  },
  dots: {
    hang: [50, 12],
    panel: "spruce",
    silhouette: `${DOT_BODY}${DOT_BERET}${dot(51, 16, 5)}`,
    parts: [
      { d: DOT_BODY, fill: "garnet" },
      { d: DOT_BERET, fill: "ink" },
      { d: dot(51, 16, 5), fill: "ink" },
      { d: `${dot(43, 60, 4.6)}${dot(62, 60, 4.6)}`, fill: "ivory" },
      { d: `${dot(44, 60.5, 2.6)}${dot(63, 60.5, 2.6)}`, fill: "ink" },
    ],
  },
  tower: {
    hang: [52, 13],
    panel: "spruce",
    silhouette: TOWER,
    parts: [
      { d: TOWER, fill: "wine" },
      { d: TOWER_LIGHT, fill: "ivory" },
      { d: TOWER_TOPS, fill: "sand" },
    ],
  },
  gift: {
    hang: [50, 29],
    panel: "spruce",
    silhouette: `${GIFT_BOX}${GIFT_BOW}`,
    parts: [
      { d: GIFT_BOX, fill: "garnet" },
      { d: "M45 33L55 33L55 96L45 96ZM17 57L82 57L82 67L17 67Z", fill: "brass" },
      { d: GIFT_BOW, fill: "brass" },
      { d: "M46 30C40 22 31 18 27 21M54 30C60 22 69 18 73 21", stroke: "wine", width: 1.6 },
      { d: dot(50, 32, 4.5), fill: "ivory" },
    ],
  },
  pin: {
    hang: [50, 18],
    panel: "garnet",
    silhouette: PIN,
    parts: [
      { d: PIN, fill: "lake" },
      { d: "M50 40L50 70M35 55L65 55", stroke: "ivory", width: 9 },
    ],
  },
  arches: {
    hang: [50, 28],
    panel: "garnet",
    parts: [
      { d: ARCH_OUTER, stroke: "ivory", width: 12.4 },
      { d: ARCH_OUTER, stroke: "lake", width: 9.2 },
      { d: ARCH_MIDDLE, stroke: "ivory", width: 12.4 },
      { d: ARCH_MIDDLE, stroke: "frost", width: 9.2 },
      { d: ARCH_INNER, stroke: "ivory", width: 12.4 },
      { d: ARCH_INNER, stroke: "brass", width: 9.2 },
    ],
  },
  letter: {
    hang: [50, 16],
    panel: "garnet",
    silhouette: TILE,
    parts: [
      { d: TILE, fill: "ink" },
      { d: RESEND_R, fill: "ivory" },
    ],
  },
  present: {
    panel: "wine",
    silhouette: `${PRESENT_BOX}${PRESENT_LID}${PRESENT_LOOPS}${PRESENT_TOP_LOOPS}`,
    parts: [
      { d: PRESENT_BOX, fill: "spruce" },
      { d: PRESENT_PAPER, fill: "sand" },
      { d: "M43 49L57 49L57 99L43 99Z", fill: "garnet" },
      { d: "M44.5 49L44.5 99M55.5 49L55.5 99", stroke: "brass", width: 1.4 },
      { d: "M9 49L91 49L91 52.5L9 52.5Z", fill: "ink" },
      { d: PRESENT_LID, fill: "spruce" },
      { d: "M4 44L96 44L96 49L4 49Z", fill: "brass" },
      { d: "M43 34L57 34L57 49L43 49Z", fill: "garnet" },
      { d: PRESENT_TAILS, fill: "wine" },
      { d: PRESENT_TOP_LOOPS, fill: "brass" },
      { d: PRESENT_LOOPS, fill: "garnet" },
      { d: "M45 30C36 19 20 11 15 18M55 30C64 19 80 11 85 18", stroke: "brass", width: 1.6 },
      { d: PRESENT_LOOPS, stroke: "ivory", width: 0.9 },
      { d: PRESENT_TOP_LOOPS, stroke: "ivory", width: 0.9 },
      { d: dot(50, 32, 6), fill: "brass" },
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
