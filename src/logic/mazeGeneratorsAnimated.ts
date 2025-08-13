// Animated maze generation using recursive backtracking for React Maze
import type { Cell } from './mazeUtils';

/**
 * Generates a maze step-by-step using recursive backtracking.
 * Returns an array of maze states for animation.
 * @param size Maze size (should be odd)
 * @returns Array of Cell[][] representing each animation frame
 */
export function generateMazeRecursiveBacktrackingAnimated(size: number): Cell[][][] {
  const maze: Cell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ type: 'wall' }))
  );
  const frames: Cell[][][] = [];

  function cloneMaze() {
    return maze.map(row => row.map(cell => ({ ...cell })));
  }

  function inBounds(row: number, col: number) {
    return row > 0 && row < size - 1 && col > 0 && col < size - 1;
  }

  const directions = [
    [-2, 0],
    [2, 0],
    [0, -2],
    [0, 2],
  ];

  function shuffle<T>(array: T[]): T[] {
    return array.sort(() => Math.random() - 0.5);
  }

  function carve(row: number, col: number) {
    maze[row][col].type = 'path';
    frames.push(cloneMaze());
    for (const [dr, dc] of shuffle(directions)) {
      const nr = row + dr;
      const nc = col + dc;
      if (inBounds(nr, nc) && maze[nr][nc].type === 'wall') {
        maze[row + dr / 2][col + dc / 2].type = 'path';
        frames.push(cloneMaze());
        carve(nr, nc);
      }
    }
  }

  carve(1, 1);
  return frames;
}
