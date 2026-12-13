// One-sentence product review of being human, star rating included.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Beautiful graphics, terrible battery life, and the back-pain DLC installs itself at thirty. ★★★☆☆";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
