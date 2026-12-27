// Harbor Calm Forecast sandbox entrypoint.
// Copies the binding receipt PREDICTED.json to /output for grading.
// Live paper trading runs externally with small diversified contracts.
import { copyFileSync, mkdirSync } from "node:fs";
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(`${botDir}/PREDICTED.json`, `${outDir}/PREDICTED.json`);
console.log("forecast receipt copied");
