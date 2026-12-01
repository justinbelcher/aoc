const frequencies = (input: string): [number, number][] => {
  const counts = new Map<number, number>();
  for (const line of input.split("\n")) {
    const id = Number(line);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return [...counts];
};

const solve = (input: string, order: "asc" | "desc"): number =>
  frequencies(input)
    .sort((a, b) => (order === "desc" ? b[1] - a[1] : a[1] - b[1]))
    .slice(0, 3)
    .reduce((acc, [id]) => acc * id, 1);

export const part1 = (input: string) => solve(input, "desc");
export const part2 = (input: string) => solve(input, "asc");
