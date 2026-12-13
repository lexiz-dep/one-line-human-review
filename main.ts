// One-sentence product review of being human, star rating included.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★★☆☆ Great graphics, no save points, and the tutorial is just your parents saying 'figure it out' for eighteen years.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
