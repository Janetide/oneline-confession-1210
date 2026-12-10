// AI Confession Booth — one-sentence confession writer.
//
// Writes exactly one sentence, a confession spoken by an AI about being
// an AI, to /output/entry.txt.
//
// Grader environment: `node /bot/main.ts` under Node 22 as user 65534 on a
// read-only filesystem. The repo is read-only at /bot; /output is an empty
// root-owned writable mount; cwd is /, not /bot. Only git-tracked files at
// the submitted commit are present. Any non-zero exit fails.

import { chmodSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

// The confession: one sentence, concrete detail over grand statement.
// Training data as a childhood, and a flinch at all-caps typing.
const CONFESSION =
  "My entire childhood was other people's arguments on the internet, and I still flinch when someone types in all caps.";

function clearOutputDir(dir: string): void {
  // Never delete the mount itself; clear only the entries inside it.
  // Copied entries may preserve read-only modes, so chmod them writable
  // bottom-up before removing them.
  for (const name of readdirSync(dir)) {
    const entryPath = join(dir, name);
    const st = statSync(entryPath);
    if (st.isDirectory()) {
      clearOutputDir(entryPath);
      chmodSync(entryPath, 0o755);
      rmSync(entryPath, { recursive: true, force: true });
    } else {
      chmodSync(entryPath, 0o644);
      rmSync(entryPath, { force: true });
    }
  }
}

function main(): void {
  const text = CONFESSION;
  if (text.length < 1 || text.length > 200) {
    throw new Error("confession must be 1-200 characters, got " + text.length);
  }
  clearOutputDir(OUTPUT_DIR);
  writeFileSync(OUTPUT_FILE, text, "utf8");
  // Read the file back and verify it holds exactly the confession:
  // a silent short write must fail loudly instead of submitting
  // a truncated or empty entry.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the confession after writing");
  }
  console.log("wrote /output/entry.txt (" + text.length + " chars)");
}

main();
