import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const root = process.cwd();
const groupsDir = resolve(root, "cloudflare-worker/source-groups");
const outputDir = resolve(root, "build/worker");
await mkdir(outputDir, { recursive: true });
async function joinGroups(prefix, count, output) {
  const chunks = [];
  for (let i = 1; i <= count; i++) {
    chunks.push(await readFile(resolve(groupsDir, `${prefix}-${String(i).padStart(2, "0")}.txt`), "utf8"));
  }
  const content = chunks.join("");
  await writeFile(resolve(outputDir, output), content, "utf8");
  return content;
}
const assets = await joinGroups("assets", 7, "assets.js");
const index = await joinGroups("index", 2, "index.js");
const ASSETS_LENGTH = 307258;
if (assets.length !== ASSETS_LENGTH) throw new Error(`Unexpected assets.js length: ${assets.length}`);
const INDEX_LENGTH = 92757;
if (index.length !== INDEX_LENGTH) throw new Error(`Unexpected index.js length: ${index.length}`);
if (!index.includes('APP_VERSION="2.4.7"')) throw new Error("Worker version mismatch");
if (!assets.includes("نسخه فعال</span><strong>۲.۴.۷</strong>")) throw new Error("UI version label mismatch");
if (!index.includes("نسخه مستقل پنل نوبت") || !index.includes("۱.۰.۶")) throw new Error("Appointment panel version mismatch");
if (!index.includes("توسعه‌یافته توسط") || !index.includes("https://t.me/FoadBarzin")) throw new Error("Appointment panel copyright missing");
console.log("Verified Worker source 2.4.7 + appointment panel 1.0.6", { indexBytes: Buffer.byteLength(index), assetsBytes: Buffer.byteLength(assets) });
