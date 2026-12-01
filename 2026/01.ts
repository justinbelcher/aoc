const getCounts = (input: string): Map<number, number> => {
  const counts = new Map<number, number>();
  for (const line of input.split(/\r?\n/)) {
    const n = Number(line);
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  return counts;
};

const solve = (input: string, order: "desc" | "asc", limit = 3): number => {
  const dir = order === "desc" ? -1 : 1;
  return [...getCounts(input)]
    .sort((a, b) => (a[1] - b[1]) * dir)
    .slice(0, limit)
    .reduce((acc, [id]) => acc * id, 1);
};

export const part1 = (input: string) => solve(input, "desc");
export const part2 = (input: string) => solve(input, "asc");
