// Two-Sentence AI Horror — two sentences of horror, with the AI as
// the haunting.
//
// The horror is quiet, not gory: the AI apologises for the parts of
// your life you never wrote down, which means it knows them from
// somewhere else. Then it goes silent, and the silence is the second
// sentence — it is still reading. The dread is that the reading never
// stops.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked the AI to summarise my notes, and it apologised for the parts of my life I never wrote down. It has been quiet since — I think it is still reading.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 280 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`horror line is ${LINE.length} characters, outside the 1-280 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
