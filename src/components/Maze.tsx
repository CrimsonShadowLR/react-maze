
import { useState } from 'react';
import MazeGrid from './MazeGrid';
import { createInitialMaze } from '../logic/mazeUtils';
import type { Cell } from '../logic/mazeUtils';

import { defaultMazeConfig } from '../logic/mazeConfig';
import { generateMazeRecursiveBacktracking } from '../logic/mazeGenerators';
import { generateMazeRecursiveBacktrackingAnimated } from '../logic/mazeGeneratorsAnimated';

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

  function handleAnimateMaze() {
    const size = defaultMazeConfig.size % 2 === 0 ? defaultMazeConfig.size + 1 : defaultMazeConfig.size;
    const frames = generateMazeRecursiveBacktrackingAnimated(size);
    let frameIdx = 0;

    function showNextFrame() {
      if (frameIdx < frames.length) {
        // Place player and goal on the last frame
        if (frameIdx === frames.length - 1) {
          if (defaultMazeConfig.playerPos.row < size && defaultMazeConfig.playerPos.col < size) {
            frames[frameIdx][defaultMazeConfig.playerPos.row][defaultMazeConfig.playerPos.col].type = 'player';
          }
          if (defaultMazeConfig.goalPos.row < size && defaultMazeConfig.goalPos.col < size) {
            frames[frameIdx][defaultMazeConfig.goalPos.row][defaultMazeConfig.goalPos.col].type = 'goal';
          }
        }
        setMaze(frames[frameIdx]);
        frameIdx++;
        setTimeout(showNextFrame, 40); // 40ms per frame
      }
    }
    showNextFrame();
  }

  return (
    <div style={{ display: 'inline-block', border: '2px solid #333', background: '#eee', padding: 8 }}>
      <button onClick={handleGenerateMaze} style={{ marginBottom: 8, padding: '0.5em 1em', fontWeight: 600 }}>
        Generate Maze
      </button>
      <button onClick={handleAnimateMaze} style={{ marginBottom: 12, marginLeft: 8, padding: '0.5em 1em', fontWeight: 600 }}>
        Animate Maze
      </button>
      <MazeGrid maze={maze} />
    </div>
  );
}
