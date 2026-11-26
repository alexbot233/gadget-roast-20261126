const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

// Comedic angle: marketed specs (16 million RGB colors, 8000Hz polling) promise premium performance, but the battery dies at the exact moment of need — the meeting. "Perfect priority settings" sarcastically reframes that flaw as a deliberate design choice. The joke lands as misdirection: the listener expects a feature brag and gets a failure report instead.
const entry =
  "My wireless mouse has 16 million RGB colors, 8000Hz polling, and a battery that dies exactly when the meeting starts — perfect priority settings.";

function validate(line) {
  if (typeof line !== "string") {
    throw new TypeError("Entry must be a string");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (line.length > 200) {
    throw new Error("Entry must be <= 200 characters");
  }
}

validate(entry);

const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
