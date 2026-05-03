import sharp from "sharp";
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const SRC_DIR = "public/images";
const MAX_DIM = 1100;
const QUALITY = 76;

async function main() {
  const entries = await readdir(SRC_DIR);
  const files = entries.filter((f) => /\.jpe?g$/i.test(f)).sort();

  let totalBefore = 0;
  let totalAfter = 0;

  for (const f of files) {
    const p = path.join(SRC_DIR, f);
    const before = (await stat(p)).size;
    const buf = await readFile(p);

    const out = await sharp(buf)
      .rotate()
      .resize({
        width: MAX_DIM,
        height: MAX_DIM,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
      .toBuffer();

    await writeFile(p, out);
    const after = out.length;
    totalBefore += before;
    totalAfter += after;
    const pct = (((before - after) / before) * 100).toFixed(0);
    console.log(
      `${f.padEnd(12)} ${(before / 1024).toFixed(0).padStart(5)}kb → ${(
        after / 1024
      )
        .toFixed(0)
        .padStart(4)}kb  (-${pct}%)`,
    );
  }

  console.log(
    `\nTotal: ${(totalBefore / 1024 / 1024).toFixed(2)}MB → ${(
      totalAfter /
      1024 /
      1024
    ).toFixed(2)}MB`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
