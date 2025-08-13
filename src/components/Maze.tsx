
import { useState } from 'react';
import MazeCell from './MazeCell';
import { createInitialMaze } from '../logic/mazeUtils';
import type { Cell } from '../logic/mazeUtils';

import { defaultMazeConfig } from '../logic/mazeConfig';
import { generateMazeRecursiveBacktracking } from '../logic/mazeGenerators';

export default function Maze() {
  const [maze, setMaze] = useState<Cell[][]>(() => createInitialMaze(defaultMazeConfig));

  function handleGenerateMaze() {
    // Use odd size for proper maze generation
    const size = defaultMazeConfig.size % 2 === 0 ? defaultMazeConfig.size + 1 : defaultMazeConfig.size;
    const generated = generateMazeRecursiveBacktracking(size);
    // Place player and goal if within bounds
    if (defaultMazeConfig.playerPos.row < size && defaultMazeConfig.playerPos.col < size) {
      generated[defaultMazeConfig.playerPos.row][defaultMazeConfig.playerPos.col].type = 'player';
    }
    if (defaultMazeConfig.goalPos.row < size && defaultMazeConfig.goalPos.col < size) {
      generated[defaultMazeConfig.goalPos.row][defaultMazeConfig.goalPos.col].type = 'goal';
    }
    setMaze(generated);
  }

  return (
    <div style={{ display: 'inline-block', border: '2px solid #333', background: '#eee', padding: 8 }}>
      <button onClick={handleGenerateMaze} style={{ marginBottom: 12, padding: '0.5em 1em', fontWeight: 600 }}>
        Generate Maze
      </button>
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
