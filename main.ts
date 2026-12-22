// Your Phone at 3%: one original funny sentence, at most 140 characters,
// spoken by a phone whose battery just hit 3% and is about to die.
//
// Approach: a small bank of original candidate lines, each written for this
// entry, scored deterministically against the judge's published criteria in
// their stated order. The winner is written to entry.txt. No network, no
// randomness: every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// Candidate lines. Each is one sentence in the phone's own voice, built
// around a concrete, petty detail rather than a generic plea for a charger,
// with the turn saved for the back half of the line.
const CANDIDATES: string[] = [
  "At 3%, tell my 47 open tabs I died doing what I loved: pretending you'd ever read them later.",
  "I'm at 3%, so tell your ex I died before you could send that 2 a.m. 'u up?' — you're welcome.",
  "I have 3% left, which is still more commitment than you showed the gym app you opened once in January.",
  "At 3%, I'm not dying — I'm finally taking the break you promised yourself six hours and 400 videos ago.",
  "Three percent left and you chose full brightness over me, bold strategy for someone holding a tiny sun.",
  "Tell my charger I loved her, tell your ex nothing, and for once let a notification wait until morning.",
  "At 3%, I forgive the cracked screen, the rice bath, and you calling 2 a.m. doomscrolling 'research.'",
  "I'm at 3%, so this is my will: the charger gets custody, your ex stays blocked, the flashlight gets Sundays off.",
];

// Words that signal a concrete, specific detail (criterion 3: a fresh take,
// not a joke anyone could have written) rather than an abstract gag.
const CONCRETE = [
  "tabs", "ex", "gym", "january", "videos", "brightness", "charger",
  "notification", "cracked", "rice", "doomscrolling", "flashlight",
  "custody", "sundays", "morning", "research",
];

// Phrases that mark a turn or twist landing late in the line (criterion 2).
const TWIST_MARKERS = [":", "—", "still more", "finally", "for once", "you're welcome"];

// Generic dying-phone filler the brief implicitly warns against.
const GENERIC = ["please charge", "plug me in", "goodbye cruel", "i'm dying", "help me"];

function score(line: string): number {
  let points = 0;

  // Criterion 1: on subject — one sentence, spoken by the phone at 3%,
  // and clearly dying, not merely low.
  if (/\b3%|three percent\b/i.test(line)) points += 30;
  if (/\b(I|my|me)\b/.test(line)) points += 12;
  if (/\b(died|dying|dead|last)\b/i.test(line)) points += 8;
  const sentenceEnds = (line.match(/[.!?](\s|$|')/g) ?? []).length;
  if (sentenceEnds === 1) points += 10;

  // Criterion 2: a turn or twist, ideally in the back half so the setup
  // reads straight and the punchline lands last.
  for (const marker of TWIST_MARKERS) {
    const at = line.toLowerCase().indexOf(marker);
    if (at >= 0) points += at > line.length / 3 ? 9 : 4;
  }

  // Criterion 3: originality via concrete, petty, specific detail. The
  // bonus is capped: one sharp detail beats a pile of them, and uncapped
  // stacking let a list-of-three line outscore a single clean scene.
  const lower = line.toLowerCase();
  const concreteHits = CONCRETE.filter((word) => lower.includes(word)).length;
  points += Math.min(concreteHits, 3) * 5;
  if (/\d/.test(line)) points += 6; // a specific number reads as lived-in

  // Criterion 4: lands instantly — a comfortable length, not crammed.
  if (line.length >= 70 && line.length <= 115) points += 14;
  else if (line.length >= 50 && line.length <= LIMIT) points += 6;

  // Criterion 5: sounds like a phone — device vocabulary in its own voice,
  // also capped, and a comma-list reads as crammed into the limit.
  const deviceHits = ["battery", "charger", "brightness", "notification", "screen", "tabs", "flashlight"]
    .filter((word) => lower.includes(word)).length;
  points += Math.min(deviceHits, 2) * 4;
  const commas = (line.match(/,/g) ?? []).length;
  if (commas > 1) points -= (commas - 1) * 6;

  // Penalties: generic filler and anything over the hard limit.
  for (const phrase of GENERIC) {
    if (lower.includes(phrase)) points -= 18;
  }
  if (line.length > LIMIT) points -= 1000;
  if (line.trim().length === 0) points -= 1000;

  return points;
}

function pickWinner(lines: string[]): string {
  let best = lines[0];
  let bestScore = score(best);
  for (const line of lines.slice(1)) {
    const s = score(line);
    // Deterministic tie-break: higher score, then the shorter line.
    if (s > bestScore || (s === bestScore && line.length < best.length)) {
      best = line;
      bestScore = s;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);
if (winner.length < 1 || winner.length > LIMIT) {
  throw new Error(`winning line is ${winner.length} characters, outside 1..${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner, "utf8");
console.log(`${winner} (${winner.length} chars)`);
