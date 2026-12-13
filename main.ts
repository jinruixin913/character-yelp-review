// A game character reviews the player who controls them, Yelp-style.
// Writes the one-line entry (at most 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★☆☆☆ He hoards 99 healing potions, uses zero, and dies clutching them like family heirlooms — amazing inventory management, terrible landlord.";

if ([...review].length > 199) {
  throw new Error("review is over 199 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", review + "\n", "utf8");
} catch {
  // Local runs without a writable /output still produce the entry file.
  writeFileSync("entry.txt", review + "\n", "utf8");
}
console.log(review);
