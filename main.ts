import { mkdirSync, writeFileSync } from "node:fs";

// The tournament-winning standup excuse (122 chars, single sentence).
const LINE =
  "My neighbour's rooster learned to crow at 8:59, and I have spent the entire morning filing a formal complaint with a bird.";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

writeEntry();
