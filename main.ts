import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Midnight Counter (30 g, ~19% concentrate)
Inspired by Black Opium, not a copy.

Grams:
Perfumer's alcohol 24.30
Coffee absolute/CO2 1.90
Vanilla absolute 1.60
Jasmine absolute 0.55
Orange blossom absolute 0.35
Pear accord 0.45
Pink pepper essential oil 0.20
Patchouli essential oil 0.40
Cedarwood essential oil 0.25
Total 30.00

Method:
1. Weigh patchouli, cedar, coffee, vanilla into clean glass; swirl.
2. Add jasmine, orange blossom, pear, then pink pepper.
3. Add alcohol slowly, cap, shake 30 seconds.
4. Macerate dark/cool 14 days, shaking daily; cure 7 more days. Chill 1h, paper-filter if cloudy, test on blotter first; adjust by drops, re-rest 48h.

Wear: 1-2 sprays, do not rub. Bitter black coffee first, vanilla beneath, florals/pear lift, woods ground it - deep gourmand, not cafe dessert. Harsh? vanilla drops. Too sweet? coffee drops.
Safety: patch test inner elbow 24-48h; avoid broken skin; check supplier/IFRA limits; flammable, keep from flame/heat.`;

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, recipe, "utf8");
}

try {
  writeEntry("/output/entry.txt");
  console.log("Wrote /output/entry.txt");
} catch {
  writeEntry("./entry.txt");
  console.log("Wrote ./entry.txt");
}
console.log(`Characters: ${[...recipe].length}`);
