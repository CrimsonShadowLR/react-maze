// MazeGrid.tsx: Renders the maze grid for the React Maze project
import type { Cell } from '../logic/mazeUtils';
import MazeCell from './MazeCell';
import React from 'react';

interface MazeGridProps {
  maze: Cell[][];
}

/**
 * MazeGrid renders a 2D array of maze cells.
 * Each row is rendered as a flex container.
 */
const MazeGrid: React.FC<MazeGridProps> = ({ maze }) => (
  <div>
    {maze.map((rowArr, row) => (
      <div key={row} style={{ display: 'flex' }}>
        {rowArr.map((cell, col) => (
          <MazeCell key={col} type={cell.type} />
        ))}
      </div>
    ))}
  </div>
);

export default MazeGrid;
