import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: an orderly codebase with an unsettling history.
const setup = "My codebase gives off haunted-library vibes: every folder is labelled, three librarians quit in 2019, ";
// Kicker: the untouched shelf is holding everything together.
const kicker = "and the one shelf nobody touches is load-bearing for the whole building.";
const entry = setup + kicker;

function validate(text: string): void {
  const length = Array.from(text).length;
  if (length < 1 || length > 199) {
    throw new Error("Entry must contain 1–199 Unicode code points.");
  }
  if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
}

validate(entry);
writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR || "/output", "entry.txt"), entry + "\n", "utf8");
