import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I reheated my tea twice watching those dots; whatever she deleted was either 'I love you' or a restraining order with bullet points.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line with no newline characters.");
}

if (line.length > 140) {
  throw new Error(`Entry is ${line.length} characters; the limit is 140.`);
}

if (line.trim().length === 0) {
  throw new Error("Entry must not be empty or whitespace only.");
}

if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

if (line.includes("\t")) {
  throw new Error("Entry must not contain tab characters.");
}

if (/ {2,}/.test(line)) {
  throw new Error("Entry must not contain consecutive spaces.");
}

if (!/[.!?]$/.test(line)) {
  throw new Error("Entry must end with terminal punctuation (. ! or ?).");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
