// Maze configuration constants and presets
import type { MazeConfig } from './mazeUtils';

export const SIZE = 10;
export const PLAYER_POS = { row: 5, col: 5 };
export const GOAL_POS = { row: SIZE - 1, col: SIZE - 1 };

export const defaultMazeConfig: MazeConfig = {
  size: SIZE,
  playerPos: PLAYER_POS,
  goalPos: GOAL_POS,
};
