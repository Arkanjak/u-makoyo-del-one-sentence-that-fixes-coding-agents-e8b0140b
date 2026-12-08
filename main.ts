// One Sentence That Fixes Coding Agents
//
// The failure mode this targets is the false "done": an agent edits code
// it never reproduced a failure for, then declares success without
// running anything. The sentence below closes that loop at both ends —
// reproduce before the edit, re-run after it, and force an explicit
// admission when verification was impossible instead of a confident claim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Reproduce the failure before you edit, rerun that exact case and the test suite after, and never say done without showing both outputs — or naming precisely what you could not verify.";

function main(): void {
  if (SENTENCE.length > 200) {
    throw new Error(`sentence is ${SENTENCE.length} characters, over the 200 limit`);
  }
  const terminators = SENTENCE.match(/[.!?](\s|$)/g) ?? [];
  if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
  console.log(SENTENCE);
  console.log(`(${SENTENCE.length} characters)`);
}

main();
