// Late Again: The One-Line Excuse-Off: make.fun entry.
// Writes the funniest believable excuse for arriving late to /output/entry.txt.
// Gate: UTF-8, 1 to 140 characters, not only white space; one sentence.
// Judge order: (1) an excuse for arriving late, (2) a real laugh on first read,
// (3) plausible enough to say walking in, (4) fresh and specific, (5) lands fast.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Drafts scored by hand against the brief; the chosen one is the stock "my ride" excuse twisted.
const drafts = [
  { text: "Sorry I'm late, my Uber driver was my old driving instructor and he made me do the parallel parking.", note: "stock ride excuse flipped; role reversal lands on the last words" },
  { text: "Sorry I'm late, the neighbor's kid sold me a $2 lemonade and I couldn't leave before the full investor pitch.", note: "good number, punchline slightly predictable" },
  { text: "Sorry I'm late, I held the door for one person and then eleven more just kept coming.", note: "very sayable, laugh is mild" },
  { text: "Sorry I'm late, my GPS said 'you have arrived' outside a cemetery and I needed a minute.", note: "dark, the laugh is a groan" },
  { text: "Sorry I'm late, my Uber driver was someone I ghosted in 2019 and he took the scenic route to talk about it.", note: "funny, but long and the ex angle is common" },
];

// Pass 2, after re-reading the brief: criterion 4 asks for "fresh and specific", so the vague "old"
// becomes a year (17 years on, he has not let it go), and "still" turns a one-off into a character beat,
// which makes the role reversal read as something that really happened (criterion 3) and lands harder.
// Pass 3, from review: "made me do the parallel parking" undersells the real joke (the passenger ends up
// driving). Five variants that say it outright; all sayable walking in.
const pass3 = [
  "Sorry I'm late, my Uber driver was my driving instructor from 2009 and he made me take the wheel to parallel park.",
  "Sorry I'm late, my Uber driver was my driving instructor from 2009, so I drove the whole way and he still gave me one star.",
  "Sorry I'm late, my Uber driver was my driving instructor from 2009, so I drove the whole way and still paid surge pricing.",
  "Sorry I'm late, my Uber driver was my driving instructor from 2009 and he pulled over halfway to make me drive the rest.",
  "Sorry I'm late, my Uber driver was my driving instructor from 2009, so I ended up driving and he failed me at the drop-off.",
];

// Pick: variant 1. Two reversals in one breath (the passenger drives, then the passenger gets rated),
// and rider ratings are real, so it holds up at second glance (criterion 3).
// Review (converged): "who made me drive" restores the instructor's authority over the passenger.
const final =
  "Sorry I'm late, my Uber driver was my driving instructor from 2009, who made me drive the whole way and still gave me one star.";

const chosen = final;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("excuse is only white space");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`excuse is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (/\n/.test(text)) throw new Error("excuse must be one line");
}

checkGate(chosen);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen, "utf8");
console.log(`wrote ${[...chosen].length} chars: ${chosen}`);
