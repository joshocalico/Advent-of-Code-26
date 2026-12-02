import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { map, reduce, takeMul } from "./day1_p1";
import { order } from "./day1_p2";

console.log(await readFile(join(import.meta.dirname, "input.txt"), { encoding: "utf8" })
    .then(map)
    .then(reduce)
    .then(order)
    .then(takeMul)
    .catch(e => console.error(e)))