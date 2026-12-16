// One line, max 120 chars: a cat texting at 3 A.M.
// Draft candidates considered:
// - hallway fridge noise, elected you to investigate barefoot
// - threw up on the rug you like, that was a decision
// - staring at the corner for 40 minutes, bring a chair
// Picked the face-sitting escalation: specific, dry, cat logic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision: swapped the flat ending for a dry sign-off, which lands
// more like a real text and makes the threat feel already decided.
const entry =
  "courtesy text: I sat on your face twice, you rolled over, so your good mug is coming off the counter. no reply needed";

if (entry.includes("\n") || entry.length < 1 || entry.length > 120) {
  throw new Error(`invalid entry: ${entry.length} chars`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(`${entry.length} chars: ${entry}`);
