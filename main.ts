// Best One Line of Python — limit: 500 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry itself is one single line of Python.
const oneLiner =
  'print("".join(chr(ord(c) + 1) for c in "Gdkkn\\x1fVnqkc"))  # one shift at a time, it says Hello World';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), oneLiner, "utf8");
