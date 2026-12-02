// Smoky Garlic Chicken Fried Rice — make.fun entry for @dylan-code12.
// Writes one original complete recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes on every run. No network, no clock, no input.
//
// The upgrade: day-old rice fried hard in a smoking wok, sauce caramelised
// on the wok's edge (never poured on the rice), egg and chicken cooked
// separately so nothing steams — grains stay separate and smoky.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SMOKY GARLIC CHICKEN FRIED RICE (serves 2)\n" +
  "Rice: 2 cups cold day-old jasmine rice. Sauce: 1 tbsp soy, 1 tbsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar. Protein: 150g chicken thigh, diced, tossed in soy + cornstarch (1 tsp each). Veg: 1/2 cup peas and carrots, 3 spring onions. Egg: 2 beaten eggs. Aromatics: 4 garlic cloves minced, 1 tsp ginger.\n" +
  "1. Wok on HIGH 2 min till smoking. Add 1 tbsp oil.\n" +
  "2. Chicken in one layer, 2 min untouched, stir-fry 1 min. Remove.\n" +
  "3. More oil, egg in, scramble 30 sec, remove.\n" +
  "4. Garlic, ginger 20 sec, peas and carrots 1 min.\n" +
  "5. Rice in, press flat, 2 min untouched for char, toss.\n" +
  "6. Sauce round the wok edge, toss 1 min. Chicken, egg, spring onions back, toss 30 sec. Serve.\n" +
  "Variations: swap chicken for 150g prawns (90 sec) or smoked tofu + chilli crisp.\n" +
  "Tips: 1) Cold day-old rice only — fresh rice clumps. 2) Never crowd the wok — cook in batches so rice fries, not steams. 3) Sauce on the hot wok edge, not the rice, so it caramelises, never soaks in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
