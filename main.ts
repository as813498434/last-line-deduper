import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
// latin1 maps bytes 0-255 to U+0000-U+00FF one-to-one, so lines stay
// byte-exact (including invalid UTF-8) and V8 keeps one-byte strings.
const text = readFileSync("/input/" + file, "latin1");

const lines = text ? text.split("\n") : [];
// Input ends with a single "\n": the final "" is the terminator, not a line.
if (text.charCodeAt(text.length - 1) === 10) lines.pop();

// Scan from the end: the first time we meet a line from behind is its
// last occurrence. Collect those, then reverse back to output order.
const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  const size = seen.size;
  seen.add(line); // one hash lookup; size grows only for a new line
  if (seen.size !== size) kept.push(line);
}
kept.reverse();

writeFileSync(
  "/output/" + file.replace(/\.in$/, ".out"),
  kept.length ? kept.join("\n") + "\n" : "",
  "latin1",
);
