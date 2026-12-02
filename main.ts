// Funniest One-Line Programmer Horoscope
// slug: u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters.
// Revised: real forecast framing ("Saturn steady in your tenth house") so it reads like a genuine horoscope until the turn; "has chosen" makes the unowned module the agent of the sting, and the ending is tighter.
const LINE = "Capricorn: with Saturn steady in your tenth house, patience pays — the legacy module nobody owns has chosen your on-call shift to introduce itself.";

import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
