
import { useState } from 'react';
import MazeCell from './MazeCell';
import { createInitialMaze } from '../logic/mazeUtils';
import type { Cell } from '../logic/mazeUtils';
import { defaultMazeConfig } from '../logic/mazeConfig';

export default function Maze() {
  const [maze, setMaze] = useState<Cell[][]>(() => createInitialMaze(defaultMazeConfig));

  return (
    <div style={{ display: 'inline-block', border: '2px solid #333', background: '#eee' }}>
      {maze.map((rowArr, row) => (
        <div key={row} style={{ display: 'flex' }}>
          {rowArr.map((cell, col) => (
            <MazeCell key={col} type={cell.type} />
          ))}
        </div>
      ))}
    </div>
  );
}
