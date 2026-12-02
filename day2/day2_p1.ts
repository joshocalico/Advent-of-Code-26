type Color = "r" | "o" | "y" | "g" | "b" | "v"

const vals: Color[] = [
    'r',
    'o',
    'y',
    'g',
    'b',
    'v',
]

function isColor(c: unknown): c is Color {
    return vals.includes(c as Color);
}

const distanceBetween = (current: Color, next: Color) => {
    if (current === next) return vals.length;

    const start = vals.findIndex((v) => v === current);

    if (start === -1) {
        throw new Error("Could not find start value")
    }

    let steps = 0;
    while (true) {
        steps++;
        if (vals[(start + steps) % vals.length] === next)
            return steps;

        if (steps > vals.length) {
            throw new Error("Could not find value in circular search")
        }
    }
}

const map = (str: string): Color[] => str.split('').filter(isColor);

const calculatePath = (program: Color[]) => {
    let current: Color = 'r';
    let distance = 0;

    let copy = [...program];

    while (copy.length !== 0) {
        const next = copy.shift()!;
        distance += distanceBetween(current, next)
        current = next;
    }

    return distance;
}

export { distanceBetween, map, calculatePath, vals };
export type { Color };