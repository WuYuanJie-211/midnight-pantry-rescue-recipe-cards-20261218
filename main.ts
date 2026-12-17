import { writeFileSync, chmodSync, mkdirSync } from "node:fs";

const card = `MIDNIGHT PANTRY RESCUE: GARLIC CHILI OIL NOODLES
Serves 1. Ten minutes, pantry only, no fresh shopping.

YOU NEED
100 g dried noodles; 3 tbsp neutral oil; 4 garlic cloves sliced; 1 tsp chili flakes; 1 tbsp soy sauce; 1 tsp vinegar; 1/2 tsp sugar; pinch of salt; 2 tbsp hot noodle water; 1/2 tsp sesame oil (optional).

METHOD
1. Boil noodles in salted water until just tender. Save 2 tbsp cooking water, then drain.
2. In your bowl, stir garlic, chili, soy, vinegar, and sugar together.
3. Heat oil until it shimmers and a garlic slice sizzles at the edge. Pour over the bowl — it should bubble and smell toasty.
4. Add noodles and reserved water. Toss 30 seconds until glossy.
5. Taste: salt, vinegar for brightness, chili for heat. Finish with sesame oil.

PRO TIP
Shimmering, not smoking. Smoking oil turns garlic bitter; shimmering oil blooms chili and keeps garlic sweet. Acrid smell? Redo the oil.`;

if (card.length < 600 || card.length > 1000) {
  throw new Error(`card length ${card.length} outside 600..1000`);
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
console.log(card);
console.error(`chars=${card.length} out=${outPath}`);
