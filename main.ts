// Your Phone at 3%: A One-Line Comedy Contest
// One original sentence spoken by a phone about to die.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3%, so my final notification is simple: you ignored 20%, and now your thumb is unemployed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
