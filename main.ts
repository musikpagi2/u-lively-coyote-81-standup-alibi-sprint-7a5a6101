import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My neighbour's rooster learned to crow at 8:59, and I have spent the entire morning filing a formal complaint with a bird.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
