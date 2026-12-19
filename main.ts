import { writeFileSync, chmodSync, mkdirSync, readFileSync, statSync } from "node:fs";

const card = `4-Minute Peanut Butter Ramen (costs 90 cents, tastes like takeout)
Ingredients: 1 pack instant ramen (discard flavor packet), 2 tbsp peanut butter, 1 tbsp soy sauce, 1 tsp honey, 1/2 tsp red pepper flakes.
1. Boil noodles for 3 minutes.
2. While boiling, whisk peanut butter, soy sauce, honey, and pepper flakes in your eating bowl.
3. Scoop 3 tbsp hot noodle water into the bowl and stir until glossy.
4. Drain noodles and toss straight into the sauce.
Pro tip: Never put peanut butter in a hot pot; it seizes and turns grainy, so always build the sauce in the cold bowl.`;

if (card.length < 1 || card.length > 1000) {
  throw new Error(`card length ${card.length} outside 1..1000 cap`);
}
const cardLines = card.split("\n");
if (cardLines.length !== 7 || cardLines.some((line) => line.trim().length === 0)) {
  throw new Error("card must be exactly 7 non-empty lines");
}
if (!cardLines[1].startsWith("Ingredients: ")) {
  throw new Error("card line 2 must list ingredients");
}
for (const step of ["1. ", "2. ", "3. ", "4. "]) {
  if (!cardLines.some((line) => line.startsWith(step))) {
    throw new Error(`card missing step ${step.trim()}`);
  }
}
if (!cardLines[6].startsWith("Pro tip: ")) {
  throw new Error("card last line must be the pro tip");
}

let outPath = "";
for (const p of ["/output/entry.txt", "/tmp/entry.txt", "entry.txt"]) {
  try {
    if (p.startsWith("/output")) mkdirSync("/output", { recursive: true });
    writeFileSync(p, card);
    outPath = p;
    break;
  } catch {}
}
try { if (outPath) chmodSync(outPath, 0o644); } catch {}
if (!outPath) {
  throw new Error("card output was not written");
}
if (readFileSync(outPath, "utf8") !== card) {
  throw new Error("card read-back mismatch");
}
if ((statSync(outPath).mode & 0o777) !== 0o644) {
  throw new Error("card mode is not 0644");
}
console.log(card);
console.error(`chars=${card.length} out=${outPath}`);
