// One Line, No Mercy — Roast Your Codebase (T-12).
// A tiny deterministic program: it writes exactly one roast line to
// /output/entry.txt (falling back to ./output/entry.txt when /output
// is not writable). Node.js 22+, no dependencies, no network access.

import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one line, 1-180 characters, naming specific flaws —
// a mountain of TODOs, zero tests, and a README promise gone stale.
const ROAST =
  "Your side project has 212 TODOs, zero tests, and a README that has promised v2 'coming soon' since 2021.";

const MAX_CHARS = 180;

function writeRoast(line: string): string {
  const candidates = ["/output", join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      const bytes = `${line}\n`;
      writeFileSync(file, bytes, "utf8");
      const written = statSync(file);
      if (written.size !== Buffer.byteLength(bytes, "utf8")) {
        throw new Error(`short write to ${file}`);
      }
      return file;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("no writable output directory found");
}

function main(): void {
  const line = ROAST.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `roast must be between 1 and ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (/\r|\n/.test(line)) {
    throw new Error("roast must be a single line");
  }
  const outFile = writeRoast(line);
  console.log(`wrote ${line.length} chars to ${outFile}`);
  console.log(line);
}

main();
