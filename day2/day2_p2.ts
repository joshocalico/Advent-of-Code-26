import { Color, vals } from "./day2_p1";

const counts = (cols: Color[]): Record<Color, number> => {
    return cols.reduce(
        (acc, cur) => { acc[cur]++; return acc; },
        Object.fromEntries(vals.map<[Color, number]>(v => [v, 0])) as Record<Color, number>);
}

const packString = (count: Record<Color, number>): string => {
    let str = "";
    let offset = 0;
    while (offset >  -vals.length) {
        const char = vals.at(offset)!;
        while (count[char] > 0) {
            str += vals.at(offset);
            count[char]--;
        }
        offset--;
    }
    return str;
}

export { counts, packString }