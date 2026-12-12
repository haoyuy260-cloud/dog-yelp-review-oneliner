import * as fs from "node:fs";
import * as path from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const line = "Four stars: he drags the vacuum out like it is hunting me, yet leaves my frayed blue rug by the back door untouched for naps and slips me toast crusts under the table — I am renewing my lease.";

const outPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outPath, line + "\n", { mode: 0o644 });
fs.chmodSync(outPath, 0o644);
