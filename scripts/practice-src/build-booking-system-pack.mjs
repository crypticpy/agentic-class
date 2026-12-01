// Builds the fictional Cedar Hollow "should we replace the booking system?" pack
// used by Put AI to Work.
// Run: node scripts/practice-src/build-booking-system-pack.mjs
// Everything is fixed (no randomness), so the answer key always matches the files.
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "public", "practice");
fs.mkdirSync(outDir, { recursive: true });
const write = (name, text) =>
  fs.writeFileSync(path.join(outDir, name), text.replace(/\n+$/, "") + "\n");
const csvCell = (v) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// ---------------------------------------------------------------------------
// 1. Complaint log: 48 rows, January to June 2026
// ---------------------------------------------------------------------------
// [date, channel, space, category, minutes, note]
const complaints = [
  ["2026-01-06", "Phone", "Room", "Could not see availability", 6, "Asked which Saturdays the Maple Room is free in March"],
  ["2026-01-09", "Front desk", "Room", "Payment problem", 14, "Card reader down, asked to come back with a check"],
  ["2026-01-15", "Phone", "Shelter", "Could not see availability", 8, "Wanted to compare three shelters for one date"],
  ["2026-01-21", "Email", "Room", "Refund delay", 25, "Cancelled booking, refund check not yet mailed"],
  ["2026-01-28", "Phone", "Field", "Phone wait", 11, "On hold during lunch hour"],
  ["2026-02-03", "Phone", "Room", "Could not see availability", 7, "Called twice to check two different dates"],
  ["2026-02-05", "Front desk", "Room", "Double booking", 40, "Two groups arrived for the Cedar Room at 6 pm"],
  ["2026-02-11", "Phone", "Shelter", "Could not see availability", 5, "Asked what is open on Memorial Day weekend"],
  ["2026-02-17", "Email", "Field", "Payment problem", 18, "Wanted to pay online, not possible"],
  ["2026-02-20", "Phone", "Room", "Phone wait", 9, "Hung up after 8 minutes and called back"],
  ["2026-02-26", "Email", "Shelter", "Other", 12, "Asked for a map of shelter locations"],
  ["2026-03-03", "Phone", "Shelter", "Could not see availability", 9, "Planning a reunion, needed June dates"],
  ["2026-03-06", "Front desk", "Field", "double-booking", 55, "Two leagues booked Field 2 for the same slot"],
  ["2026-03-10", "Phone", "Room", "Could not see availability", 6, "Asked for evening openings"],
  ["2026-03-13", "Email", "Shelter", "Refund delay", 30, "Rain cancellation, refund took three weeks"],
  ["2026-03-19", "Phone", "Shelter", "Phone wait", 12, "On hold, then cut off"],
  ["2026-03-24", "Front desk", "Room", "Payment problem", 16, "Receipt showed the wrong room"],
  ["2026-03-27", "Phone", "Field", "Could not see availability", 7, "Coach needed weekday slots"],
  ["2026-04-01", "Phone", "Shelter", "Could not see availability", 8, "Asked about the Fourth of July"],
  ["2026-04-03", "Front desk", "Shelter", "Double booking", 45, "Two birthday parties at Shelter 4"],
  ["2026-04-08", "Email", "Room", "Payment problem", 15, "Asked for an invoice for a nonprofit"],
  ["2026-04-10", "Phone", "Shelter", "Could not see availability", 6, "Wanted a shelter near the playground"],
  ["2026-04-15", "Phone", "Field", "Phone wait", 10, "Called three times before getting through"],
  ["2026-04-17", "Email", "Shelter", "Refund delay", 28, "Refund sent to an old address"],
  ["2026-04-22", "Front desk", "Room", "Double booking", 38, "Staff training and a rental overlapped"],
  ["2026-04-24", "Phone", "Shelter", "Could not see availability", 7, "Asked for any Saturday in May"],
  ["2026-04-29", "Phone", "Room", "Payment problem", 17, "Deposit recorded twice"],
  ["2026-05-01", "Phone", "Shelter", "Could not see availability", 9, "Compared two shelters by phone"],
  ["2026-05-05", "Front desk", "Shelter", "Double booking", 50, "Graduation parties overlapped at Shelter 2"],
  ["2026-05-08", "Phone", "Shelter", "Phone wait", 13, "Long hold on a Monday morning"],
  ["2026-05-08", "Phone", "Shelter", "Phone wait", 13, "Long hold on a Monday morning"],
  ["2026-05-12", "Email", "Field", "Could not see availability", 6, "Asked for a list of open field times"],
  ["2026-05-14", "Front desk", "Shelter", "double-booking", 60, "Family reunion and company picnic, same shelter"],
  ["2026-05-19", "Phone", "Room", "Payment problem", 14, "Could not pay by phone"],
  ["2026-05-21", "Phone", "Shelter", "Could not see availability", 8, "Asked about June weekends"],
  ["2026-05-27", "Email", "Shelter", "Refund delay", 32, "Refund still pending after a month"],
  ["2026-05-29", "Phone", "Shelter", "Could not see availability", 7, "Wanted to see what is left for Labor Day"],
  ["2026-06-02", "Phone", "Shelter", "Could not see availability", 8, "Called to check four dates"],
  ["2026-06-04", "Front desk", "Shelter", "Double booking", 42, "Two parties at Shelter 1"],
  ["2026-06-09", "Phone", "Field", "Phone wait", 12, "On hold over lunch"],
  ["2026-06-11", "Email", "Room", "Payment problem", 15, "Charged the non-resident rate by mistake"],
  ["2026-06-12", "Front desk", "Shelter", "Double booking", 48, "Shelter 6 given to two families"],
  ["2026-06-16", "Phone", "Shelter", "Could not see availability", 6, "Asked which shelters have power"],
  ["2026-06-18", "Email", "Shelter", "Refund delay", 27, "Asked twice about a storm refund"],
  ["2026-06-19", "Front desk", "Field", "Double booking", 44, "Tournament and practice overlapped"],
  ["2026-06-23", "Phone", "Shelter", "Payment problem", 16, "Wanted to split a payment between two cards"],
  ["2026-06-25", "Phone", "Room", "Other", 10, "Asked whether the kitchen is included"],
  ["2026-06-30", "Phone", "Shelter", "Phone wait", 11, "On hold on the last day of the month"],
];
const header = ["Complaint_ID", "Date", "Channel", "Space_Type", "Category", "Minutes_To_Resolve", "Notes"];
const rows = complaints.map((c, i) => [`CMP-${String(i + 101)}`, ...c]);
write(
  "booking-complaint-log.csv",
  [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n")
);

// --- Work out the answer key from the rows above ---
const norm = (cat) => (/double/i.test(cat) ? "Double booking" : cat);
const seen = new Set();
const unique = [];
const duplicates = [];
for (const r of rows) {
  const key = r.slice(1).join("|");
  if (seen.has(key)) duplicates.push(r[0]);
  else {
    seen.add(key);
    unique.push(r);
  }
}
const byCat = new Map();
for (const r of unique) {
  const cat = norm(r[4]);
  const entry = byCat.get(cat) ?? { n: 0, minutes: 0 };
  entry.n += 1;
  entry.minutes += r[5];
  byCat.set(cat, entry);
}
const byMonth = new Map();
for (const r of unique) {
  const m = r[1].slice(0, 7);
  byMonth.set(m, (byMonth.get(m) ?? 0) + 1);
}
const pct = (n) => Math.round((n / unique.length) * 100);
const catLines = [...byCat.entries()]
  .sort((a, b) => b[1].n - a[1].n)
  .map(
    ([cat, e]) =>
      `- ${cat}: ${e.n} (${pct(e.n)}%), average ${(e.minutes / e.n).toFixed(1)} minutes to resolve`
  );
const rawDouble = rows.filter((r) => r[4] === "Double booking").length;
const altDouble = rows.filter((r) => r[4] === "double-booking").length;

write(
  "booking-complaint-log-answer-key.txt",
  `ANSWER KEY - booking-complaint-log.csv (Fictional Practice Data)

Use this to check the AI's counts yourself. Do not give this file to the AI.

ROWS
- Rows in the file: ${rows.length}
- Exact duplicate rows: ${duplicates.length} (${duplicates.join(", ")} repeats the row above it)
- Unique complaints: ${unique.length}

TRAPS TO CATCH
1. One complaint was entered twice. Count ${unique.length}, not ${rows.length}.
2. "Double booking" is spelled two ways: "Double booking" (${rawDouble} rows) and "double-booking" (${altDouble} rows). They are the same category: ${rawDouble + altDouble} in total.
3. The log covers January to June only. Complaints rise toward summer, when shelters are busiest. Six months cannot show whether the problem is getting worse year over year.

COMPLAINTS BY CATEGORY (unique complaints, spellings merged)
${catLines.join("\n")}

COMPLAINTS BY MONTH (unique complaints)
${[...byMonth.entries()].map(([m, n]) => `- ${m}: ${n}`).join("\n")}

WHAT THE LOG CANNOT TELL YOU
- How many residents had a problem and did not complain.
- Whether complaints per booking are rising, because the log has no booking counts by month.
`
);

// ---------------------------------------------------------------------------
// 2. Current system notes
// ---------------------------------------------------------------------------
write(
  "booking-system-current-notes.txt",
  `CEDAR HOLLOW PARKS & RECREATION - FACILITY BOOKING: HOW IT WORKS TODAY
(Fictional Practice Data. Notes gathered by the front-desk lead, July 2026.)

THE SYSTEM
- Name: Reservation Ledger, a desktop database installed in 2012.
- Runs on two front-desk computers. Staff cannot open it from home or from another building.
- The company that made it stopped supporting it in June 2024. An IT contractor keeps it running.

HOW RESIDENTS BOOK
- By phone or in person only. There is no web page showing which spaces are free.
- Payment by card or check at the front desk. No online payment.
- Staff type each booking into the Reservation Ledger by hand.

WHAT CAN BE BOOKED
- 14 spaces: 6 picnic shelters, 5 community rooms, 3 sports fields.

VOLUME (fiscal year 2026, July 2025 to June 2026)
- Bookings taken: 2,340
- Rental revenue: $187,200 (an average of $80 per booking)
- Front-desk staff time: about 9 minutes per booking by phone or in person
- Monthly export to the finance system: done by hand, about 2 hours a month

STAFF COST
- Front-desk loaded hourly rate (pay plus benefits) used for planning: $32 an hour

RULES ANY REPLACEMENT MUST MEET
- Records: booking records must be kept for 3 years.
- Payments: card payments must go through a provider approved by the Finance Department.
- Accessibility: any public web page must meet the city's accessibility standard (WCAG 2.1 AA).
- Purchasing: any contract worth more than $25,000 in total needs City Council approval.
- Phone and in-person booking must stay available for residents who do not use the internet.

OPEN QUESTIONS NOBODY HAS ANSWERED YET
- How many residents give up because they cannot see what is free?
- Could the finance export be automated?
- Who would own the new system: Parks & Recreation or IT?
`
);

// ---------------------------------------------------------------------------
// 3. Budget line
// ---------------------------------------------------------------------------
write(
  "booking-system-budget-line.txt",
  `CEDAR HOLLOW PARKS & RECREATION - BOOKING SYSTEM BUDGET NOTES
(Fictional Practice Data. From the Senior Budget Analyst, August 2026.)

WHAT WE PAY NOW
- Reservation Ledger upkeep (IT contractor): $3,600 a year

WHAT IS SET ASIDE FOR FISCAL YEAR 2027
- One-time technology replacement money: $18,000
- New recurring money for software: $9,000 a year

LIMITS
- The $9,000 a year is a ceiling. Anything above it needs a budget amendment.
- The $18,000 can only be spent once, on setup, data transfer or training.
- A contract worth more than $25,000 in total, over its full term, goes to City Council.

NOT IN THIS BUDGET
- Staff time. Hours saved at the front desk do not reduce the budget unless a position changes.
- Card processing fees, which are paid from a separate Finance account today.
`
);

// ---------------------------------------------------------------------------
// 4. Two fictional vendor one-pagers
// ---------------------------------------------------------------------------
write(
  "booking-vendor-one-pagers.txt",
  `ONLINE FACILITY BOOKING - TWO VENDOR ONE-PAGERS
(Fictional Practice Data. Both companies are made up. These are sales sheets, written by the vendors.)

======================================================================
VENDOR A - LARKFIELD RESERVE
======================================================================
A1. "The number one choice of modern parks departments."
A2. Annual subscription: $7,800 a year, covering up to 20 bookable spaces.
A3. One-time setup, data transfer and staff training: $6,000.
A4. Contract term: 3 years minimum.
A5. "Trusted by more than 300 agencies."
A6. "Cuts front-desk phone calls by 60%."
A7. Card payments: 2.9% per transaction. The city chooses whether the resident or the city pays it.
A8. Accessibility: "WCAG 2.1 AA conformance statement available on request."
A9. Your data: export every booking to a spreadsheet file at any time, at no charge.
A10. Phone bookings: staff can enter a booking for a caller on the same screen.

======================================================================
VENDOR B - TALLGRASS BOOKING
======================================================================
B1. "Booking software with no setup headaches."
B2. Annual subscription: $5,400 a year, unlimited spaces.
B3. One-time setup: $2,500. Data transfer from your old system is quoted separately.
B4. Contract term: month to month. Cancel with 30 days' notice.
B5. Booking fee: $1.50 for each completed booking, billed to the city monthly.
B6. "Integrates with any finance system."
B7. Card payments: 3.1% per transaction, paid by the resident.
B8. "Residents love it: 4.8 stars."
B9. Your data: export available through our support team.
B10. Accessibility: not mentioned.
`
);

// ---------------------------------------------------------------------------
// 5. Pilot evaluation from a fictional neighbouring city
// ---------------------------------------------------------------------------
write(
  "booking-pilot-evaluation-summary.txt",
  `CITY OF LINDEN RIDGE - ONLINE FACILITY BOOKING: 12-MONTH REVIEW (SUMMARY)
(Fictional Practice Data. Linden Ridge is a made-up city of about 61,000 residents.)

1. BACKGROUND
Linden Ridge Parks Department moved from phone-only booking to an online booking system on July 1, 2025. This summary covers the first 12 months. It was written by the Parks Department with input from the software vendor.

2. WHAT WAS MEASURED
2.1 Share of bookings made online: 58% by month 12 (from 0% before launch). Source: system records.
2.2 Phone calls asking about availability: 410 a month before launch, 190 a month in months 10 to 12. Source: front-desk call tally.
2.3 Double bookings: 14 in the year before launch, 2 in the year after. Source: incident log.
2.4 Residents aged 65 and over: 80% of their bookings were still made by phone in month 12. Source: system records.
2.5 Complaints about the card fee: 23 in 12 months. Source: complaint log.

3. RESIDENT SURVEY
3.1 An online survey was linked from the booking confirmation email. 212 people replied.
3.2 71% said they were satisfied or very satisfied.
3.3 The survey was only sent to people who completed a booking online.

4. STAFF VIEW
4.1 "Staff love the new system and would never go back." (Parks Director)
4.2 Front-desk hours were not tracked before or after launch.

5. VENDOR NOTE
5.1 "This industry-leading platform delivers transformational results for communities of every size."

6. COST
6.1 Total cost in the first year: not stated in this summary.

7. RECOMMENDATION IN THE REPORT
7.1 "Every city our size should move to online booking without delay."
`
);

console.log(
  `Booking system pack written: ${rows.length} log rows, ${unique.length} unique complaints.`
);
console.log(catLines.join("\n"));
console.log([...byMonth.entries()].map(([m, n]) => `${m}: ${n}`).join(" | "));
