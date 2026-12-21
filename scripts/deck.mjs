// Turns a slide deck PDF into what the Case competitions section shows:
//   src/assets/covers/<name>.png     the cover card, from a slide, unless that file already exists
//   public/decks/<name>/01-1200.webp, 01-2400.webp …   every slide at two widths, for the viewer
//   public/decks/<name>.pdf          the original, for "PDF ↗"
// Usage: npm run deck -- ~/Downloads/deck.pdf banxx [cover page, default 1]
// To use your own cover, put a 16:9 image at src/assets/covers/<name>.png. Passing a cover page replaces it.
// Needs pdftoppm (brew install poppler).
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

const [pdf, name, coverArg] = process.argv.slice(2);
if (!pdf || !name || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: npm run deck -- <file.pdf> <name, like banxx> [cover page]");
  process.exit(1);
}
const cover = Number(coverArg ?? 1);
const coverFile = join(resolve(import.meta.dirname, ".."), "src/assets/covers", `${name}.png`);
const writeCover = coverArg !== undefined || !existsSync(coverFile);
const root = resolve(import.meta.dirname, "..");
const slidesDir = join(root, "public/decks", name);
const tmp = mkdtempSync(join(tmpdir(), "deck-"));

try {
  execFileSync("pdftoppm", ["-png", "-scale-to-x", "2400", "-scale-to-y", "-1", pdf, join(tmp, "s")]);
  const pages = readdirSync(tmp).filter((f) => f.endsWith(".png")).sort();
  if (!pages.length) throw new Error("pdftoppm made no pages");
  if (cover < 1 || cover > pages.length) throw new Error(`Cover page must be 1 to ${pages.length}`);

  rmSync(slidesDir, { recursive: true, force: true });
  mkdirSync(slidesDir, { recursive: true });
  mkdirSync(join(root, "src/assets/covers"), { recursive: true });
  await Promise.all([
    // Smart subsampling keeps small text crisp in lossy WebP.
    ...pages.flatMap((p, i) =>
      [1200, 2400].map((w) =>
        sharp(join(tmp, p))
          .resize({ width: w })
          .webp({ quality: 84, smartSubsample: true })
          .toFile(join(slidesDir, `${String(i + 1).padStart(2, "0")}-${w}.webp`)),
      ),
    ),
    ...(writeCover ? [sharp(join(tmp, pages[cover - 1])).resize({ width: 1320 }).png().toFile(coverFile)] : []),
  ]);
  copyFileSync(pdf, join(root, "public/decks", `${name}.pdf`));
  console.log(`${name}: ${pages.length} slides. In site.ts, set pages: ${pages.length} and import the cover from "../assets/covers/${name}.png".`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
