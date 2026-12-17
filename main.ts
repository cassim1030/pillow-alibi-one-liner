// The Pillow's Alibi: One Funny Line
// slug: u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Don't blame me: I supported his drooling head all night, and this morning I finally asked him to return the favor.";

function checkEntry(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (chars < 1 || chars > 160) throw new Error(`entry length out of gate: ${chars}`);
  if (text.includes("\n")) throw new Error("entry must be one line");
}

function writeEntry(text: string): void {
  checkEntry(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${[...text].length} chars)`);
}

writeEntry(entry);
