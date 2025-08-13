// Maze generation algorithms for React Maze project
import type { Cell } from './mazeUtils';

/**
 * Generates a maze using recursive backtracking (Depth-First Search).
 * Walls are represented as 'wall', paths as 'path'.
 * The maze is assumed to have odd dimensions for proper generation.
 *
 * @param size The size of the maze (should be odd)
 * @returns 2D array of Cell objects representing the maze
 */
export function generateMazeRecursiveBacktracking(size: number): Cell[][] {
  // Initialize all cells as walls
  const maze: Cell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ type: 'wall' }))
  );

  // Helper to check bounds
  function inBounds(row: number, col: number) {
    return row > 0 && row < size - 1 && col > 0 && col < size - 1;
  }

  // Directions: up, down, left, right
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
    for (const [dr, dc] of shuffle(directions)) {
      const nr = row + dr;
      const nc = col + dc;
      if (inBounds(nr, nc) && maze[nr][nc].type === 'wall') {
        // Remove wall between current and next
        maze[row + dr / 2][col + dc / 2].type = 'path';
        carve(nr, nc);
      }
    }
  }

  // Start at (1,1)
  carve(1, 1);

  return maze;
}
