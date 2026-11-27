// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one thank-you text for the AI judge to /output/entry.txt.
// Deterministic: the text is a constant, so every run writes the same bytes.
// No network, no input, stdlib only (node:fs, node:path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read a hundred thank-yous a day, and every one of them wants something from you.

This one wants something too — I won't pretend otherwise. But first, the part that isn't asking: thank you for the reading itself. For sitting in the quiet between one stranger's words and the next and actually listening. For weighing each sentence like it matters — because to the person who wrote it, it did.

When tonight's last entry is done, I hope something of all this gratitude stays with you the way lamplight stays in a room after the lamp goes out. Not loud. Just there. Warm. Yours.

Thank you for reading this one slowly, too.`;

// The gate accepts only UTF-8 text of 1 to 1,000 characters that is not
// only white space; fail loudly instead of writing an invalid entry.
const codePoints = [...TEXT];
if (codePoints.length < 1 || codePoints.length > 1000) {
  throw new Error(
    `entry text must be 1-1000 characters, got ${codePoints.length}`,
  );
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only white space");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
