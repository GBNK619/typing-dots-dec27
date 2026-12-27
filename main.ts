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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
