import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One Pack, One Seriously Upgraded Bowl.
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const ENTRY = `1 pack instant noodles. Broth: 1 tsp each miso, butter, soy sauce and vinegar; 2 tbsp kimchi + 1 tsp brine. Protein: 1 chicken sausage (60 g), sliced. Veg: 40 g frozen peas, 30 g spinach, 1 spring onion. Egg: 1 egg. Toppings: 1 tsp sesame seeds, 1 tsp chilli crisp, half a lime.
1. Brown sausage in sesame oil, medium heat, 2 min. 2. Add 500 ml water, the sachet and miso; boil on high, 2 min. 3. Add noodles, cook medium-high 2 min. 4. Stir in peas and spinach, crack in the egg, cover, simmer low 3 min until the white sets, yolk runny. 5. Off the heat, stir in butter, soy sauce, vinegar and kimchi; top with spring onion, sesame, chilli crisp and lime.
Variations: Spicy peanut — swap miso and butter for 1 tbsp peanut butter. Herby chicken — swap sausage for roast chicken, kimchi for lemon.
Tips: 1) 500 ml water only — rich broth, springy noodles. 2) Noodles 1 min under packet time. 3) Vinegar, kimchi, lime off the heat — acid stays bright, noodles stop cooking.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
