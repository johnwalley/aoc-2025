import { readFileSync } from "node:fs";
import { join } from "node:path";

export const readInput = (day: string) =>
  readFileSync(join(process.cwd(), day, "input.txt"), "utf8").trim();
