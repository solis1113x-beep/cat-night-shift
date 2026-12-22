import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const source = join(here, "entry.jpg");
const size = statSync(source).size;
if (size > 1_048_576) {
  throw new Error(`entry image must be at most 1 MiB, got ${size} bytes`);
}
copyFileSync(source, join(outputDir, "entry.png"));
console.log("entry.png written (1024x1024 JPEG)");
