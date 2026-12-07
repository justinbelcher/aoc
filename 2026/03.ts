const parseGrid = (input: string): string[] => input.trimEnd().split("\n");

// A square is determined by its top-left and bottom-right corners: two
// trees on the same southeast diagonal (same r - c). The candidate is a
// real square iff the other two corners are also trees.
export const part1 = (input: string): number => {
  const grid = parseGrid(input);

  const diagonals = new Map<number, [number, number][]>();
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] !== "#") continue;
      const key = r - c;
      const group = diagonals.get(key);
      if (group) group.push([r, c]);
      else diagonals.set(key, [[r, c]]);
    }
  }

  let count = 0;
  for (const group of diagonals.values()) {
    for (let i = 0; i < group.length; i++) {
      const [r1, c1] = group[i];
      for (let j = i + 1; j < group.length; j++) {
        const [r2, c2] = group[j];
        if (grid[r1][c2] === "#" && grid[r2][c1] === "#") count++;
      }
    }
  }
  return count;
};

// A square at any rotation is determined by one directed side: for trees
// P and Q = P + (dr, dc), rotating the side vector to (-dc, dr) gives the
// other two corners P + (-dc, dr) and Q + (-dc, dr). Iterating ordered
// pairs with this fixed rotation direction finds each square exactly
// 4 times, once per directed side in cyclic order.
export const part2 = (input: string): number => {
  const grid = parseGrid(input);
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  const trees: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "#") trees.push([r, c]);
    }
  }

  const isTree = (r: number, c: number): boolean =>
    r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "#";

  let hits = 0;
  for (let i = 0; i < trees.length; i++) {
    const [r1, c1] = trees[i];
    for (let j = 0; j < trees.length; j++) {
      if (i === j) continue;
      const [r2, c2] = trees[j];
      const dr = r2 - r1;
      const dc = c2 - c1;
      if (isTree(r1 - dc, c1 + dr) && isTree(r2 - dc, c2 + dr)) hits++;
    }
  }
  return hits / 4;
};
