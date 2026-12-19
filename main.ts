import { writeFileSync, chmodSync, mkdirSync, readFileSync, statSync } from "node:fs";

const title = "5-Minute Savory Peanut-Soy Ramen";
const ingredients =
  "Ingredients: 1 pack (85g) instant ramen (discard seasoning), 1.5 tbsp (24g) smooth peanut butter, 1 tbsp (15ml) soy sauce, 1 tsp (5ml) toasted sesame oil, 1 tsp (5ml) rice vinegar, 1/2 tsp chili crisp or flakes, 60ml hot noodle water.";
const steps = [
  "1. Whisk peanut butter, soy sauce, sesame oil, vinegar, and chili in your serving bowl until a thick paste forms.",
  "2. Boil noodles 3 minutes; ladle 60ml starchy cooking water directly into the bowl.",
  "3. Whisk briskly until the paste emulsifies into a creamy, pourable sauce.",
  "4. Drain noodles, drop them into the bowl, and toss until evenly coated.",
];
const tip =
  "Pro Tip: Add the hot noodle water 2 tablespoons at a time while whisking—dumping it all at once makes the peanut butter seize.";

const card = [title, ingredients, "Method:", ...steps, tip].join("\n");

if (card.length < 600 || card.length > 950) {
  throw new Error(`card length ${card.length} outside 600..950 gate`);
}
const cardLines = card.split("\n");
if (cardLines.length !== 8 || cardLines.some((line) => line.trim().length === 0)) {
  throw new Error("card must be exactly 8 non-empty lines");
}
if (!cardLines[1].startsWith("Ingredients: ")) {
  throw new Error("card line 2 must list ingredients");
}
if (cardLines[2] !== "Method:") {
  throw new Error("card line 3 must be the method header");
}
steps.forEach((step, i) => {
  if (cardLines[3 + i] !== step || !step.startsWith(`${i + 1}. `)) {
    throw new Error(`card step ${i + 1} out of order`);
  }
});
for (const measure of ["85g", "24g", "15ml", "5ml", "60ml"]) {
  if (!ingredients.includes(measure)) {
    throw new Error(`card ingredients missing measure ${measure}`);
  }
}
if (card.endsWith("\n") || card.includes("\r")) {
  throw new Error("card must use bare LF line breaks with no trailing newline");
}
if (!cardLines[7].startsWith("Pro Tip: ")) {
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
