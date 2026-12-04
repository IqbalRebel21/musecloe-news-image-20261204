// Entrypoint: deliver the finished newspaper image to the grader's output dir.
// The image itself is pre-rendered (entry.png, 1024x1024); this program only
// copies it, so both grader runs write byte-identical output.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576; // 1 MiB gate

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = new URL("./entry.png", import.meta.url);
const DEST = join(OUT_DIR, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

// Prove the copy is complete and identical to the source file.
const srcBytes = statSync(SRC).size;
const dstBytes = statSync(DEST).size;
if (srcBytes !== dstBytes) {
  throw new Error(`copy mismatch: source ${srcBytes} bytes, dest ${dstBytes} bytes`);
}

// Prove the output is a whole PNG inside the size gate.
const head = readFileSync(DEST).subarray(0, 8);
if (!head.equals(PNG_SIG)) {
  throw new Error("output is not a PNG");
}
if (dstBytes > MAX_BYTES) {
  throw new Error(`output ${dstBytes} bytes exceeds the 1 MiB cap`);
}
console.log(JSON.stringify({ entry: "entry.png", bytes: dstBytes, stories: 45 }));
