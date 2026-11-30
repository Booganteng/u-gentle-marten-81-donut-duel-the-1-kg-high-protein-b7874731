// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe as UTF-8 text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Dough weight, computed from the ingredient amounts below (milk counted
// as 450 g for 450 ml). Verified by running this program: 1,776 g total.
const doughGrams = 1000 + 11 + 120 + 15 + 100 + 450 + 80;
const rings = 24;
const gramsPerRing = doughGrams / rings; // 74

const entry = `High-Protein Donuts - 1 kg flour, 24 rings

Yield: ${doughGrams.toLocaleString("en-US")} g dough, ${gramsPerRing} g per ring.

Dough: 1,000 g high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 large eggs (about 100 g), 450 ml warm milk (40 C), 80 g melted butter.

Mix the flour, yeast, sugar and salt. Add the eggs and warm milk and mix into a shaggy dough. Knead 10-12 minutes until smooth and stretchy (windowpane test). Work in the butter; knead 5 minutes more until glossy. Rest 10 minutes, covered.

Rise 60-75 minutes at 28 C until doubled. Roll 1.5 cm thick and cut 8 cm rings, weighing each at 74 g. Proof 30-40 minutes until puffy. Fry at 170-175 C, 60-90 seconds a side, until deep golden; drain on a rack.

Sugar glaze: whisk 150 g icing sugar, 3 tbsp milk and 1 tsp vanilla. Chocolate glaze: melt 150 g dark chocolate with 60 ml cream. Dip warm donuts.

Tips: hold the oil at 170-175 C with a thermometer - cool oil makes greasy donuts. Do not over-proof; fry in small batches. Cool on a rack; eat the same day.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
