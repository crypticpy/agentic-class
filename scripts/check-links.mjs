// Checks that every link in data/resources.json still works.
//   npm run check-links            report only
//   npm run check-links -- --write  also stamp "lastVerified" on links that passed
// YouTube videos are checked through YouTube's public oEmbed lookup, which also
// tells us if a video was removed or made private.
import fs from "node:fs";
import path from "node:path";

const file = path.join(process.cwd(), "data", "resources.json");
let text = fs.readFileSync(file, "utf8");
const { resources } = JSON.parse(text);
const write = process.argv.includes("--write");
const today = new Date().toISOString().slice(0, 10);

async function check(resource) {
  const isVideo = /youtube\.com\/watch|youtu\.be\//.test(resource.url);
  const target = isVideo
    ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(resource.url)}`
    : resource.url;
  try {
    const response = await fetch(target, {
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: { "User-Agent": "Mozilla/5.0 (link check)" },
    });
    if (response.ok) return { ok: true };
    // The video is live, but its owner has turned off playing it inside other sites
    if (isVideo && response.status === 401) return { ok: true, note: "opens on YouTube only" };
    // Some sites refuse automated visits even though the page is fine
    if (!isVideo && [401, 403, 429].includes(response.status)) {
      return { ok: false, manual: true, detail: `HTTP ${response.status} (blocks automated checks)` };
    }
    return { ok: false, detail: `HTTP ${response.status}` };
  } catch (error) {
    return { ok: false, detail: error.name === "TimeoutError" ? "timed out" : String(error.message) };
  }
}

const broken = [];
const manual = [];
let passed = 0;
for (let i = 0; i < resources.length; i += 6) {
  const batch = resources.slice(i, i + 6);
  const results = await Promise.all(batch.map(check));
  results.forEach((result, index) => {
    const resource = batch[index];
    if (result.ok) {
      passed += 1;
      if (write) {
        const start = text.indexOf(`"id": "${resource.id}"`);
        const end = text.indexOf("}", start);
        const block = text.slice(start, end);
        const updated = block.includes('"lastVerified"')
          ? block.replace(/"lastVerified": "[^"]*"/, `"lastVerified": "${today}"`)
          : block.replace(/\s*$/, `,\n      "lastVerified": "${today}"\n    `);
        text = text.slice(0, start) + updated + text.slice(end);
      }
    } else if (result.manual) {
      manual.push(`${resource.id}: ${result.detail}\n     ${resource.url}`);
    } else {
      broken.push(`${resource.id}: ${result.detail}\n     ${resource.url}`);
    }
  });
}

if (write) fs.writeFileSync(file, text);
console.log(`${passed} of ${resources.length} links OK${write ? ` (stamped ${today})` : ""}.`);
if (manual.length) console.log("\nCheck these by hand in a browser:\n - " + manual.join("\n - "));
if (broken.length) {
  console.error("\nBroken links:\n - " + broken.join("\n - "));
  process.exit(1);
}
