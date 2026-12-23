import type { ImageMetadata } from "astro";
import sharp from "sharp";

const COLUMNS = 124;
/** Character cells are taller than they are wide. */
const CELL_RATIO = 0.685;

/**
 * Samples an image into rows of digits, 0 (dark) to 9 (light), joined with "|".
 * Runs at build time; `ImageGrid` turns the digits into characters in the browser.
 */
export async function sampleBrightness(image: ImageMetadata): Promise<string> {
  // Astro keeps the source path on imported images but leaves it out of the public type.
  const { fsPath } = image as ImageMetadata & { fsPath: string };
  const rows = Math.round(COLUMNS * (image.height / image.width) * CELL_RATIO);

  const pixels = await sharp(fsPath)
    .resize(COLUMNS, rows, { fit: "fill" })
    .flatten({ background: "#fff" })
    .greyscale()
    .raw()
    .toBuffer();

  // Stretch contrast, ignoring the darkest and lightest 2%.
  const sorted = Uint8Array.from(pixels).sort();
  const low = sorted[Math.floor(sorted.length * 0.02)];
  const high = sorted[Math.floor(sorted.length * 0.98)];
  const range = Math.max(1, high - low);

  return Array.from({ length: rows }, (_, row) =>
    Array.from(pixels.subarray(row * COLUMNS, (row + 1) * COLUMNS), (value) =>
      Math.min(9, Math.max(0, Math.floor(((value - low) / range) * 10))),
    ).join(""),
  ).join("|");
}
