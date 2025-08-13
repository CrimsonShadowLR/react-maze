// Maze utility types and functions for React Maze project

export type MazeCellType = 'wall' | 'path' | 'player' | 'goal';

export interface Cell {
  type: MazeCellType;
}

export interface MazeConfig {
  size: number;
  playerPos: { row: number; col: number };
  goalPos: { row: number; col: number };
}

/**
 * Creates an initial maze grid with walls, player, and goal.
 * @param config Maze configuration
 * @returns 2D array of Cell objects
 */
export function createInitialMaze(config: MazeConfig): Cell[][] {
  const { size, playerPos, goalPos } = config;
  const maze: Cell[][] = [];
  for (let row = 0; row < size; row++) {
    const rowArr: Cell[] = [];
    for (let col = 0; col < size; col++) {
      let type: MazeCellType = 'path';
      if (row === 0 || row === size - 1 || col === 0 || col === size - 1) type = 'wall';
      if (row === playerPos.row && col === playerPos.col) type = 'player';
      if (row === goalPos.row && col === goalPos.col) type = 'goal';
      rowArr.push({ type });
    }
    maze.push(rowArr);
  }
  return maze;
}
