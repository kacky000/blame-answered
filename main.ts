import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One programmer joke in one line.
const LIMIT = 140;
const text = "I asked the team who broke the build, and git blame answered before anyone could: me.";

const n = [...text].length;
if (!text.trim() || n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
