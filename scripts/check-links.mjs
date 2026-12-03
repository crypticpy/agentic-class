// Checks every unique https:// URL across all data/*.json files.
// Usage:
//   node scripts/check-links.mjs
//   node scripts/check-links.mjs --dry-run
//   node scripts/check-links.mjs --md-out link-report.md --json-out link-report.json
//   node scripts/check-links.mjs --write
//
// Classification tiers:
//   live        HTTP 200..399 (or YouTube oEmbed 401: live, embedding disabled)
//   manualCheck HTTP 401, 403, 429, 5xx, timeout, or other WAF/transient blocks
//   dead        HTTP 404, 410, DNS ENOTFOUND, or confirmed YouTube oEmbed 404
//
// Exit code: 0 when dead.length === 0, 1 when dead.length > 0.

import fs from "node:fs";
import path from "node:path";

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const MAX_GLOBAL_CONCURRENCY = 8;
const MAX_PER_HOST_CONCURRENCY = 2;
const TIMEOUT_MS = 12_000;
const RETRY_DELAY_MS = 1_500;
const MAX_RETRIES = 1;

const URL_REGEX = /https:\/\/[^\s"<>\x27`)\]}]+/g;

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    write: false,
    jsonOut: null,
    mdOut: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--write") {
      opts.write = true;
    } else if (arg === "--json-out") {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        throw new Error("--json-out requires a file path");
      }
      opts.jsonOut = next;
      i += 1;
    } else if (arg.startsWith("--json-out=")) {
      opts.jsonOut = arg.slice("--json-out=".length);
    } else if (arg === "--md-out") {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        throw new Error("--md-out requires a file path");
      }
      opts.mdOut = next;
      i += 1;
    } else if (arg.startsWith("--md-out=")) {
      opts.mdOut = arg.slice("--md-out=".length);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return opts;
}

function isPlaceholderHost(hostname) {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "example.com" ||
    host === "example.org" ||
    host === "example.net" ||
    host.endsWith(".example") ||
    host.endsWith(".example.com") ||
    host.endsWith(".example.org") ||
    host.endsWith(".example.net")
  );
}

function discoverUrls(dataDir) {
  const jsonFiles = fs
    .readdirSync(dataDir)
    .filter(
      (name) =>
        name.endsWith(".json") &&
        !name.endsWith(".example.json") &&
        !name.endsWith(".local.json")
    )
    .sort();

  const urlToFiles = new Map();
  const byFile = [];

  for (const fileName of jsonFiles) {
    const relPath = `data/${fileName}`;
    const raw = fs.readFileSync(path.join(dataDir, fileName), "utf8");
    const parsed = JSON.parse(raw);
    const fileUrls = new Set();

    function walk(value) {
      if (typeof value === "string") {
        const matches = value.match(URL_REGEX);
        if (!matches) return;
        for (const match of matches) {
          const cleaned = match.replace(/[.,;:!?]+$/, "");
          try {
            const u = new URL(cleaned);
            if (u.protocol !== "https:") continue;
            if (isPlaceholderHost(u.hostname)) continue;
          } catch {
            continue;
          }
          fileUrls.add(cleaned);
          if (!urlToFiles.has(cleaned)) {
            urlToFiles.set(cleaned, new Set());
          }
          urlToFiles.get(cleaned).add(relPath);
        }
      } else if (Array.isArray(value)) {
        for (const item of value) walk(item);
      } else if (value && typeof value === "object") {
        for (const v of Object.values(value)) walk(v);
      }
    }

    walk(parsed);
    byFile.push({ file: relPath, count: fileUrls.size });
  }

  const entries = [...urlToFiles.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([url, files]) => ({
      url,
      sources: [...files].sort(),
    }));

  return { entries, byFile };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isDnsNotFound(error) {
  const code = error?.code || error?.cause?.code || "";
  if (code === "ENOTFOUND") return true;
  const text = `${error?.message || ""} ${error?.cause?.message || ""}`;
  return /\bENOTFOUND\b/i.test(text);
}

function isTimeoutError(error) {
  return (
    error?.name === "TimeoutError" ||
    error?.name === "AbortError" ||
    error?.code === "UND_ERR_CONNECT_TIMEOUT" ||
    error?.cause?.code === "UND_ERR_CONNECT_TIMEOUT" ||
    error?.cause?.code === "ETIMEDOUT"
  );
}

async function fetchWithRetry(targetUrl) {
  let lastResult = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await fetch(targetUrl, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "User-Agent": USER_AGENT,
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      response.body?.cancel().catch(() => {});
      lastResult = { ok: true, status: response.status, finalUrl: response.url };

      if (response.status >= 500 && attempt < MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS);
        continue;
      }
      return lastResult;
    } catch (error) {
      const dnsNotFound = isDnsNotFound(error);
      const timedOut = isTimeoutError(error);
      const message = timedOut
        ? `Timed out after ${TIMEOUT_MS / 1000}s`
        : dnsNotFound
          ? "DNS ENOTFOUND"
          : String(error?.cause?.message || error?.message || error);

      lastResult = { ok: false, dnsNotFound, timedOut, message };

      if (!dnsNotFound && attempt < MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS);
        continue;
      }
      return lastResult;
    }
  }

  return lastResult;
}

function classifyStandardFetch(res, notePrefix = "") {
  const prefix = notePrefix ? `${notePrefix}: ` : "";
  if (!res.ok) {
    if (res.dnsNotFound) {
      return { tier: "dead", status: null, detail: `${prefix}DNS ENOTFOUND` };
    }
    return { tier: "manualCheck", status: null, detail: `${prefix}${res.message}` };
  }

  const { status } = res;
  if (status >= 200 && status <= 399) {
    return { tier: "live", status, detail: `${prefix}HTTP ${status}` };
  }
  if (status === 404 || status === 410) {
    return { tier: "dead", status, detail: `${prefix}HTTP ${status}` };
  }
  return { tier: "manualCheck", status, detail: `${prefix}HTTP ${status}` };
}

async function checkUrl(url) {
  const parsed = new URL(url);
  const host = parsed.hostname.toLowerCase();
  const isYouTubeHost =
    host === "youtu.be" ||
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com";

  if (isYouTubeHost) {
    const pathname = parsed.pathname;
    const isWatch =
      host === "youtu.be" ||
      pathname === "/watch" ||
      pathname.startsWith("/shorts/") ||
      pathname.startsWith("/live/");
    const isPlaylist = pathname === "/playlist";
    const isChannel =
      pathname.startsWith("/@") ||
      pathname.startsWith("/c/") ||
      pathname.startsWith("/channel/") ||
      pathname.startsWith("/user/");

    if (isWatch || isPlaylist || isChannel) {
      const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;

      if (isWatch) {
        const res = await fetchWithRetry(oembedUrl);
        if (!res.ok) {
          if (res.dnsNotFound) {
            return { tier: "dead", status: null, detail: "YouTube oEmbed DNS ENOTFOUND" };
          }
          return { tier: "manualCheck", status: null, detail: `YouTube oEmbed: ${res.message}` };
        }
        if (res.status >= 200 && res.status <= 399) {
          return { tier: "live", status: res.status, detail: `YouTube oEmbed HTTP ${res.status}` };
        }
        if (res.status === 401) {
          return {
            tier: "live",
            status: res.status,
            detail: "YouTube oEmbed HTTP 401 (live, embedding disabled)",
          };
        }
        if (res.status === 404 || res.status === 410) {
          return {
            tier: "dead",
            status: res.status,
            detail: `YouTube oEmbed HTTP ${res.status} (video unavailable)`,
          };
        }
        return {
          tier: "manualCheck",
          status: res.status,
          detail: `YouTube oEmbed HTTP ${res.status}`,
        };
      }

      if (isPlaylist) {
        const oembedRes = await fetchWithRetry(oembedUrl);
        if (oembedRes.ok && oembedRes.status >= 200 && oembedRes.status <= 399) {
          return {
            tier: "live",
            status: oembedRes.status,
            detail: `YouTube playlist oEmbed HTTP ${oembedRes.status}`,
          };
        }
        if (oembedRes.ok && oembedRes.status === 401) {
          return {
            tier: "live",
            status: oembedRes.status,
            detail: "YouTube playlist oEmbed HTTP 401 (live, embedding disabled)",
          };
        }
        // Fall back cleanly if oEmbed is not supported for this playlist URL
        const directRes = await fetchWithRetry(url);
        return classifyStandardFetch(directRes, "YouTube playlist fallback");
      }

      if (isChannel) {
        // YouTube oEmbed does not support channel URLs; fall back cleanly to direct fetch
        const directRes = await fetchWithRetry(url);
        return classifyStandardFetch(directRes, "YouTube channel fallback");
      }
    }
  }

  const res = await fetchWithRetry(url);
  return classifyStandardFetch(res);
}

async function runWithHostLimit(items, getHost, worker, { maxGlobal, maxPerHost }) {
  const results = new Array(items.length);
  const pending = items.map((item, index) => ({
    item,
    index,
    host: getHost(item),
  }));
  const activeByHost = new Map();
  let activeGlobal = 0;
  let completed = 0;

  return new Promise((resolve, reject) => {
    if (pending.length === 0) {
      resolve(results);
      return;
    }

    let failed = false;

    function pump() {
      if (failed) return;
      while (activeGlobal < maxGlobal) {
        const nextIdx = pending.findIndex(
          (task) => (activeByHost.get(task.host) || 0) < maxPerHost
        );
        if (nextIdx === -1) break;

        const [task] = pending.splice(nextIdx, 1);
        activeGlobal += 1;
        activeByHost.set(task.host, (activeByHost.get(task.host) || 0) + 1);

        Promise.resolve()
          .then(() => worker(task.item))
          .then((result) => {
            results[task.index] = result;
            activeGlobal -= 1;
            const remaining = (activeByHost.get(task.host) || 1) - 1;
            if (remaining <= 0) {
              activeByHost.delete(task.host);
            } else {
              activeByHost.set(task.host, remaining);
            }
            completed += 1;
            if (completed === items.length) {
              resolve(results);
            } else {
              pump();
            }
          })
          .catch((error) => {
            failed = true;
            reject(error);
          });
      }
    }

    pump();
  });
}

function escapeMdCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function buildMarkdownReport(report) {
  const lines = [];
  lines.push("# Automated Link & Freshness Check");
  lines.push("");
  lines.push(`Last checked: \`${report.checkedAt}\``);
  lines.push("");
  lines.push("| Status | Count |");
  lines.push("| --- | ---: |");
  lines.push(`| Live (200..399) | ${report.counts.live} |`);
  lines.push(`| Manual Check (401/403/429/5xx/timeout) | ${report.counts.manualCheck} |`);
  lines.push(`| Dead (404/410/DNS/YouTube oEmbed 404) | ${report.counts.dead} |`);
  lines.push(`| **Total Unique URLs** | **${report.totalUrls}** |`);
  lines.push("");

  lines.push(`## Dead Links (${report.dead.length})`);
  lines.push("");
  if (report.dead.length === 0) {
    lines.push("No dead links found.");
  } else {
    lines.push("| URL | Reason | Referenced In |");
    lines.push("| --- | --- | --- |");
    for (const item of report.dead) {
      lines.push(
        `| ${escapeMdCell(item.url)} | ${escapeMdCell(item.detail)} | ${escapeMdCell(item.sources.join(", "))} |`
      );
    }
  }
  lines.push("");

  lines.push("<details>");
  lines.push(
    `<summary>Manual Check Links (${report.manualCheck.length}) - bot-blocked, rate-limited, 5xx, or timed out</summary>`
  );
  lines.push("");
  if (report.manualCheck.length === 0) {
    lines.push("No links required manual review.");
  } else {
    lines.push("| URL | Reason | Referenced In |");
    lines.push("| --- | --- | --- |");
    for (const item of report.manualCheck) {
      lines.push(
        `| ${escapeMdCell(item.url)} | ${escapeMdCell(item.detail)} | ${escapeMdCell(item.sources.join(", "))} |`
      );
    }
  }
  lines.push("");
  lines.push("</details>");
  lines.push("");

  lines.push("<details>");
  lines.push(`<summary>URL Breakdown by Data File (${report.byFile.length} files)</summary>`);
  lines.push("");
  lines.push("| File | Unique URLs |");
  lines.push("| --- | ---: |");
  for (const row of report.byFile) {
    lines.push(`| \`${row.file}\` | ${row.count} |`);
  }
  lines.push("");
  lines.push("</details>");
  lines.push("");

  return lines.join("\n");
}

function writeFileEnsuringDir(filePath, content) {
  const abs = path.resolve(process.cwd(), filePath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf8");
}

function stampResourcesLastVerified(dataDir, liveUrlSet, today) {
  const file = path.join(dataDir, "resources.json");
  let text = fs.readFileSync(file, "utf8");
  const { resources } = JSON.parse(text);
  let stamped = 0;

  for (const resource of resources) {
    if (!liveUrlSet.has(resource.url)) continue;
    const start = text.indexOf(`"id": "${resource.id}"`);
    if (start === -1) continue;
    const end = text.indexOf("}", start);
    if (end === -1) continue;
    const block = text.slice(start, end);
    const updated = block.includes('"lastVerified"')
      ? block.replace(/"lastVerified": "[^"]*"/, `"lastVerified": "${today}"`)
      : block.replace(/\s*$/, `,\n      "lastVerified": "${today}"\n    `);
    text = text.slice(0, start) + updated + text.slice(end);
    stamped += 1;
  }

  fs.writeFileSync(file, text, "utf8");
  return stamped;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const dataDir = path.join(process.cwd(), "data");
  const { entries, byFile } = discoverUrls(dataDir);

  if (opts.dryRun) {
    console.log(
      `Discovered ${entries.length} unique https:// URLs across ${byFile.length} data/*.json files:`
    );
    for (const row of byFile) {
      console.log(`  - ${row.file}: ${row.count}`);
    }
    console.log("Dry run complete (no network requests made).");
    process.exit(0);
  }

  const checkedAt = new Date().toISOString();
  const today = checkedAt.slice(0, 10);

  const results = await runWithHostLimit(
    entries,
    (entry) => new URL(entry.url).hostname.toLowerCase(),
    async (entry) => {
      const outcome = await checkUrl(entry.url);
      return {
        url: entry.url,
        sources: entry.sources,
        ...outcome,
      };
    },
    {
      maxGlobal: MAX_GLOBAL_CONCURRENCY,
      maxPerHost: MAX_PER_HOST_CONCURRENCY,
    }
  );

  const live = results.filter((r) => r.tier === "live");
  const manualCheck = results.filter((r) => r.tier === "manualCheck");
  const dead = results.filter((r) => r.tier === "dead");

  const report = {
    checkedAt,
    totalUrls: entries.length,
    counts: {
      live: live.length,
      manualCheck: manualCheck.length,
      dead: dead.length,
    },
    byFile,
    dead,
    manualCheck,
    live,
  };

  if (opts.write) {
    const liveUrlSet = new Set(live.map((r) => r.url));
    const stamped = stampResourcesLastVerified(dataDir, liveUrlSet, today);
    console.log(`Stamped lastVerified=${today} on ${stamped} live resources in data/resources.json.`);
  }

  if (opts.jsonOut) {
    writeFileEnsuringDir(opts.jsonOut, JSON.stringify(report, null, 2) + "\n");
  }

  if (opts.mdOut) {
    writeFileEnsuringDir(opts.mdOut, buildMarkdownReport(report));
  }

  console.log(
    `Checked ${entries.length} unique URLs: ${live.length} live, ${manualCheck.length} manualCheck, ${dead.length} dead.`
  );

  if (manualCheck.length > 0) {
    console.log("\nManual check (WAF/bot-blocked, 5xx, or timeout):");
    for (const item of manualCheck) {
      console.log(` - [${item.detail}] ${item.url} (${item.sources.join(", ")})`);
    }
  }

  if (dead.length > 0) {
    console.error("\nDead links:");
    for (const item of dead) {
      console.error(` - [${item.detail}] ${item.url} (${item.sources.join(", ")})`);
    }
    process.exit(1);
  }

  process.exit(0);
}

main().catch((error) => {
  console.error(`Link check failed: ${error?.message || error}`);
  process.exit(1);
});
