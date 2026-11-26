// 26 November 2026: publish the newspaper image rendered beside this module.
import { copyFile, mkdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("./entry.png", import.meta.url));
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = resolve(outputDirectory, "entry.png");

await mkdir(outputDirectory, { recursive: true });
if (resolve(source) !== destination) {
  await copyFile(source, destination);
}

// Validate the destination so a truncated transfer cannot count as an entry.
const copied = await stat(destination);
if (!copied.isFile() || copied.size === 0 || copied.size > 1_048_576) {
  throw new Error(`entry.png must contain 1–1048576 bytes; received ${copied.size}`);
}
