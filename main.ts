// One-line excuse for missing the 9 AM call.
// The building cut the water mid-shampoo, so the kettle became the shower.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry, the building cut our water at 8:55, mid-shampoo. " +
  "I rinsed with the kettle. My hair still whistles when it dries.";

const outputPath = "/output/entry.txt";
const gateLimit = 120;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  if (/[ \t]{2,}/.test(line)) {
    throw new Error("entry must not contain doubled spaces or tabs");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay on a single line");
  }
  const characters = [...line].length;
  if (characters > gateLimit) {
    throw new Error(`entry is ${characters} characters, gate is ${gateLimit}`);
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes < characters) {
    throw new Error("utf8 byte count fell below the character count");
  }
  if (!line.startsWith("Sorry,")) {
    throw new Error("the excuse should open with the apology itself");
  }
  if (!line.endsWith(".")) {
    throw new Error("the excuse should end on its final full stop");
  }
}

checkLine(excuse);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== excuse) {
  throw new Error("read-back does not match the excuse that was written");
}
checkLine(readBack);
console.log(`wrote ${[...readBack].length} characters to ${outputPath}`);
