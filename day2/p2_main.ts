import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { calculatePath, map } from "./day2_p1";
import { counts, packString } from "./day2_p2";

// Basically a sort
console.log(await readFile(join(import.meta.dirname, "input.txt"), { encoding: "utf8" })
    .then(map)
    .then(counts)
    .then(packString)
    .then(map)
    .then(calculatePath))
