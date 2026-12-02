const map = (str: string): number[] => str.split("\n").map(Number);

const reduce = (nums: number[]): Record<number, number> => nums.reduce(
    (acc: Record<number, number>, cur: number) => { acc[cur] = (acc[cur] || 0) + 1; return acc; }, {});

const order = (rec: Record<number, number>) => Object.entries<number>(rec).sort(([_ka, a], [_kb, b]) => b - a)

const takeMul = (arr: [string, number][]) =>
        arr.slice(0, 3)
            .map(a => Number.parseInt(a[0]))
            .reduce((acc, cur) => acc * cur)

export {
    map, reduce, order, takeMul
}