// Builds the fictional Cedar Hollow Parks & Recreation practice spreadsheets.
// Run: node scripts/practice-src/build-practice-data.mjs
// Output is deterministic (seeded), so the answer key always matches the CSV.
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "public", "practice");
fs.mkdirSync(outDir, { recursive: true });

// Small seeded random number generator (mulberry32)
function rng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const csvCell = (v) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const toCsv = (rows) => rows.map((r) => r.map(csvCell).join(",")).join("\n") + "\n";

// ---------------------------------------------------------------------------
// 1. Equipment checkout log (for the Small Internal App recipe and Path D)
// ---------------------------------------------------------------------------
{
  const rand = rng(20261129);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const items = [
    ["Folding tables", 12], ["Folding chairs", 40], ["Canopy tent", 3],
    ["PA system", 1], ["Projector", 1], ["Soccer goal set", 2],
    ["Cone set", 4], ["Cooler", 3],
  ];
  // Inconsistent spellings a real shared sheet picks up over time
  const variants = {
    "PA system": ["PA system", "PA System", "P.A. system"],
    "Canopy tent": ["Canopy tent", "canopy tents", "Canopy Tent"],
    "Folding chairs": ["Folding chairs", "Chairs (folding)"],
  };
  const people = [
    "Dana Whitlock", "Marcus Oyelaran", "Priya Venkataraman", "Tomás Ferreira",
    "June Akagi", "Lionel Brandt", "Farah Idris", "Noel Castellanos",
  ];
  const uses = [
    "Youth Soccer", "Senior Fitness", "Summer Day Camp", "Community Garden",
    "Adult Pickleball", "Swim Lessons", "Fall Festival", "Volunteer Orientation",
    "Movie Night at Lakeside Pavilion",
  ];
  const conditions = ["Good", "Good", "Good", "Good", "Needs cleaning", "Damaged"];
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

  const rows = [[
    "Checkout ID", "Date Out", "Item", "Qty", "Borrowed By", "For",
    "Due Back", "Date Returned", "Condition on Return", "Notes",
  ]];
  let day = new Date(Date.UTC(2026, 8, 1)); // 1 Sep 2026
  for (let i = 1; i <= 40; i++) {
    day = addDays(day, Math.floor(rand() * 4));
    const [item, maxQty] = pick(items);
    const label = variants[item] ? pick(variants[item]) : item;
    const qty = 1 + Math.floor(rand() * maxQty);
    const due = addDays(day, 1 + Math.floor(rand() * 5));
    const stillOut = i > 36; // the last few are not back yet
    const late = !stillOut && rand() < 0.2;
    const returned = stillOut ? "" : iso(addDays(due, late ? 1 + Math.floor(rand() * 4) : -Math.floor(rand() * 2)));
    const condition = stillOut ? "" : pick(conditions);
    let notes = "";
    if (condition === "Damaged") notes = pick(["One leg bent", "Cracked lid", "Torn carry bag", "Missing power cable"]);
    else if (late) notes = "Returned late";
    else if (stillOut) notes = "Still out";
    rows.push([
      `CO-${String(i).padStart(3, "0")}`, iso(day), label, qty, pick(people),
      pick(uses), iso(due), returned, condition, notes,
    ]);
  }
  fs.writeFileSync(path.join(outDir, "equipment-checkout-log.csv"), toCsv(rows));
}

// ---------------------------------------------------------------------------
// 2. Monthly program metrics with planted flaws + answer key (Dashboard recipe)
// ---------------------------------------------------------------------------
{
  const rand = rng(424242);
  const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
  const programs = [
    // name, registrations range, visits per registration, sessions, fee per registration
    ["Youth Soccer", [80, 120], [3, 4], [12, 16], 45],
    ["Senior Fitness", [35, 55], [5, 7], [16, 20], 20],
    ["Swim Lessons", [60, 95], [3, 4], [16, 24], 60],
    ["Summer Day Camp", [0, 0], [0, 0], [0, 0], 180], // set per month below
    ["Community Garden", [20, 35], [2, 3], [4, 6], 15],
    ["Adult Pickleball", [40, 70], [4, 6], [12, 18], 25],
  ];
  const months = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
  const monthNames = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Clean, correct records first
  const clean = [];
  for (const [mi, month] of months.entries()) {
    for (const [name, reg, vis, ses, fee] of programs) {
      let registrations, sessions, attendance;
      if (name === "Summer Day Camp") {
        if (mi > 1) continue; // camp only runs in July and August
        registrations = between(140, 170);
        sessions = between(20, 22);
        attendance = registrations * between(14, 17);
      } else {
        if (name === "Community Garden" && mi === 5) continue; // garden closed in December
        registrations = between(reg[0], reg[1]);
        sessions = between(ses[0], ses[1]);
        attendance = registrations * between(vis[0], vis[1]);
      }
      const satisfaction = (between(38, 49) / 10).toFixed(1);
      clean.push({ month, mi, name, registrations, attendance, sessions, revenue: registrations * fee, satisfaction });
    }
  }

  // Now make the messy export a learner receives
  const money = (n) => `$${n.toLocaleString("en-US")}`;
  const header = ["Month", "Program", "Registrations", "Attendance (visits)", "Sessions Held", "Revenue ($)", "Satisfaction (1-5)"];
  const flaws = [];
  const rows = [header];
  const find = (name, month) => clean.find((r) => r.name === name && r.month === month);
  const dup = find("Swim Lessons", "2026-09");
  const blankRevenue = find("Adult Pickleball", "2026-10");
  const textNumber = find("Summer Day Camp", "2026-08");
  const dropped = find("Senior Fitness", "2026-11");

  for (const r of clean) {
    if (r === dropped) {
      flaws.push(`Missing row: ${r.name} has no row for Nov 2026 (every other month is present). The real figures were ${r.registrations} registrations, ${r.attendance} visits and ${money(r.revenue)}. Ask the program lead rather than letting AI fill it in.`);
      continue;
    }
    // Mixed month formats: Jul/Aug as "Jul 2026", Sep/Oct as "2026-09", Nov/Dec as "11/2026"
    const monthLabel = r.mi < 2 ? `${monthNames[r.mi]} 2026` : r.mi < 4 ? r.month : `${r.month.slice(5)}/2026`;
    const row = [
      monthLabel, r.name, r.registrations,
      r === textNumber ? r.attendance.toLocaleString("en-US") : r.attendance,
      r.sessions, r === blankRevenue ? "" : r.revenue, r.satisfaction,
    ];
    rows.push(row);
    if (r === dup) rows.push([...row]);
  }
  const rowOf = (r) => rows.findIndex((x) => x[1] === r.name && rows.indexOf(x) > 0 && (
    x[0] === `${monthNames[r.mi]} 2026` || x[0] === r.month || x[0] === `${r.month.slice(5)}/2026`)) + 1;
  flaws.unshift(
    `Mixed month formats: July–August are written like "Jul 2026", September–October like "2026-09", and November–December like "11/2026". Sorting or grouping by month goes wrong until they match.`,
    `Duplicate row: ${dup.name}, Sep 2026 appears twice (spreadsheet rows ${rowOf(dup)} and ${rowOf(dup) + 1}). Counting both adds ${dup.registrations} registrations, ${dup.attendance} visits and ${money(dup.revenue)} that never happened.`,
    `Blank cell: Revenue is empty for ${blankRevenue.name}, Oct 2026 (row ${rowOf(blankRevenue)}). The correct figure is ${money(blankRevenue.revenue)} (${blankRevenue.registrations} registrations × $25).`,
    `Number stored as text: Attendance for ${textNumber.name}, Aug 2026 (row ${rowOf(textNumber)}) is typed as "${textNumber.attendance.toLocaleString("en-US")}" with a comma, so Excel may skip it in a SUM.`,
  );
  fs.writeFileSync(path.join(outDir, "monthly-program-metrics.csv"), toCsv(rows));

  // Answer key: totals for the data as it SHOULD be read
  // (duplicate removed, blank revenue filled, text number fixed; the missing November row stays missing)
  const usable = clean.filter((r) => r !== dropped);
  const sum = (arr, k) => arr.reduce((s, r) => s + r[k], 0);
  const naive = {
    registrations: sum(usable, "registrations") + dup.registrations,
    attendance: sum(usable, "attendance") + dup.attendance - textNumber.attendance,
    revenue: sum(usable, "revenue") + dup.revenue - blankRevenue.revenue,
  };
  const lines = [
    "Cedar Hollow Parks & Recreation — Monthly Program Metrics",
    "ANSWER KEY (fictional practice data)",
    "",
    "Use this to check your own totals after you clean monthly-program-metrics.csv.",
    "Try the exercise first, then compare.",
    "",
    "THE 5 PLANTED PROBLEMS",
    ...flaws.map((f, i) => `${i + 1}. ${f}`),
    "",
    "CORRECT TOTALS (after removing the duplicate, filling the blank revenue cell,",
    "and fixing the text number; the missing November row is still missing)",
    `  Data rows that should remain: ${usable.length}`,
    `  Total registrations: ${sum(usable, "registrations").toLocaleString("en-US")}`,
    `  Total attendance (visits): ${sum(usable, "attendance").toLocaleString("en-US")}`,
    `  Total revenue: ${money(sum(usable, "revenue"))}`,
    `  Average satisfaction (simple average of the ${usable.length} rows): ${(usable.reduce((s, r) => s + Number(r.satisfaction), 0) / usable.length).toFixed(2)}`,
    "",
    "IF YOU SKIP THE CLEAN-UP, YOU WILL PROBABLY GET THESE WRONG TOTALS",
    `  Registrations: ${naive.registrations.toLocaleString("en-US")} (duplicate counted twice)`,
    `  Attendance: ${naive.attendance.toLocaleString("en-US")} (duplicate counted, text number skipped)`,
    `  Revenue: ${money(naive.revenue)} (duplicate counted, blank cell treated as zero)`,
    "",
    "TOTALS BY PROGRAM (cleaned)",
    ...programs.map(([name]) => {
      const p = usable.filter((r) => r.name === name);
      return `  ${name.padEnd(18)} ${String(p.length).padStart(2)} months | ${String(sum(p, "registrations")).padStart(4)} registrations | ${String(sum(p, "attendance")).padStart(5)} visits | ${money(sum(p, "revenue")).padStart(8)}`;
    }),
    "",
    "WORTH NOTICING",
    "  - Summer Day Camp only runs in July and August, and Community Garden closes in",
    "    December. Those gaps are real, not errors. Senior Fitness in November is the error.",
    "  - A good AI answer points these gaps out and asks, instead of quietly filling them in.",
    "",
  ];
  fs.writeFileSync(path.join(outDir, "monthly-program-metrics-answer-key.txt"), lines.join("\n"));
}

console.log("Practice data written to public/practice/");
