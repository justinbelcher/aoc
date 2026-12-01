import { readFileSync } from "node:fs";

const [year, dayArg] = process.argv.slice(2);
if (!year || !dayArg) {
  console.error("Usage: node run.ts <year> <day>");
  process.exit(1);
}

const day = dayArg.padStart(2, "0");
const input = readFileSync(`./${year}/${day}.txt`, "utf8").trimEnd();
const mod = await import(`./${year}/${day}.ts`);

for (const part of ["part1", "part2"] as const) {
  if (typeof mod[part] !== "function") continue;
  const t0 = performance.now();
  const ans = mod[part](input);
  const ms = (performance.now() - t0).toFixed(2);
  console.log(`${part}: ${ans} (${ms}ms)`);
}
