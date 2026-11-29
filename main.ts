// news-image-20261128 entrypoint (Node 22, standard library only).
// Reproduces the 1024x1024 world-news image for Saturday 28 November 2026:
// the program copies the bundled entry.png beside this file into the output
// directory, so running it twice yields byte-identical results every time.
// 39 stories, 7 regions, every one first reported on 28 November 2026.
// Headlines: M5.0 LA quake, Taiwan election + nuclear referendum, Victoria vote.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1024 * 1024;
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = path.dirname(fileURLToPath(import.meta.url));
const config = {
  inputFile: path.join(here, "entry.png"),
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  outFile: "entry.png",
};

function abort(reason) {
  console.error(`error: ${reason}`);
  process.exit(1);
}

function loadArtwork() {
  if (!fs.existsSync(config.inputFile)) abort("bundled entry.png not found");
  const data = fs.readFileSync(config.inputFile);
  if (data.length < SIGNATURE.length) abort("entry.png is too small to be a PNG");
  if (!data.subarray(0, SIGNATURE.length).equals(SIGNATURE)) {
    abort("entry.png does not start with the PNG signature");
  }
  if (data.length > LIMIT_BYTES) {
    abort(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
  }
  return data;
}

function publish(artwork) {
  fs.mkdirSync(config.outDir, { recursive: true });
  const destination = path.join(config.outDir, config.outFile);
  fs.writeFileSync(destination, artwork);
  const written = fs.readFileSync(destination);
  if (!written.equals(artwork)) abort("output did not round-trip byte-for-byte");
  console.log(`wrote ${destination} (${artwork.length} bytes)`);
}

publish(loadArtwork());
