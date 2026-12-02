import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { calculatePath, map } from "./day2_p1";

console.log(await readFile(join(import.meta.dirname, "input.txt"), { encoding: "utf8" })
    .then(map)
    .then(calculatePath))
