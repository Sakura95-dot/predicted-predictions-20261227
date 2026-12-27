// Harbor forecast sandbox entrypoint, authored for this race.
// Reads PREDICTED.json receipt and writes a fresh copy to /output.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const receipt = readFileSync(botDir + "/PREDICTED.json", "utf8");
writeFileSync(outDir + "/PREDICTED.json", receipt, { mode: 0o644 });
chmodSync(outDir + "/PREDICTED.json", 0o644);
console.log("forecast receipt written");
