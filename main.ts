// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Entry program: writes one complete 10-minute, high-protein breakfast
// recipe to /output/entry.txt. Deterministic, no network, Node 22+.

const ENTRY = `THE ONE-PAN CHEESY OAT FRITTATA
The breakfast that eats like a frittata, costs like oats, and cleans out your fridge.

Serves 1 - 10 minutes - ~38 g protein - about $1.40

INGREDIENTS
- 3 eggs
- 40 g rolled oats (about 1/2 cup)
- 60 ml milk or water
- 1 handful frozen spinach (about 50 g)
- 40 g grated cheddar
- 1 dollop Greek yogurt (about 2 tbsp)
- 1 tsp butter or oil, salt, pepper, hot sauce

STEPS
1. Melt the butter in a small pan over medium heat; toast the oats 1 minute until nutty.
2. Beat the eggs with the milk, salt and pepper; pour over the oats.
3. Scatter in the frozen spinach and half the cheese; cook 3 minutes until the edges set.
4. Flip it like a pancake (or slide under the grill 1 minute); cook 2 minutes more.
5. Top with the rest of the cheese, a cold spoonful of yogurt and hot sauce. Eat straight from the pan.`;

import { mkdirSync, writeFileSync } from "node:fs";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write an invalid entry.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || ENTRY.length > 1000) {
  throw new Error(`Entry gate failed: ${ENTRY.length} chars (must be 1-1000)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
