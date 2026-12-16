import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const partsDir = resolve(root, "cloudflare-worker/source-parts");
const outputDir = resolve(root, "build/worker");
await mkdir(outputDir, { recursive: true });

async function joinParts(prefix, count, output) {
  const chunks = [];
  for (let i = 1; i <= count; i++) {
    const name = `${prefix}-${String(i).padStart(3, "0")}.txt`;
    chunks.push(await readFile(resolve(partsDir, name), "utf8"));
  }
  const content = chunks.join("");
  await writeFile(resolve(outputDir, output), content, "utf8");
  return content;
}

const assets = await joinParts("assets", 26, "assets.js");
const index = await joinParts("index", 8, "index.js");
if (!index.includes('APP_VERSION="2.4.5"')) {
  throw new Error("Assembled Worker version does not match expected v2.4.5");
}
if (!assets.includes("نسخه فعال</span><strong>۲.۴.۵</strong>")) {
  throw new Error("Assembled UI does not contain the active v2.4.5 label");
}
console.log("Worker source assembled and verified:", {
  version: "2.4.5",
  indexBytes: Buffer.byteLength(index),
  assetsBytes: Buffer.byteLength(assets)
});
