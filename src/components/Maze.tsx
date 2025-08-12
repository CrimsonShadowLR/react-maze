import MazeCell from './MazeCell';

const SIZE = 10;
const PLAYER_POS = { row: 5, col: 5 };
const GOAL_POS = { row: SIZE - 1, col: SIZE - 1 };

function getCellType(row: number, col: number): 'wall' | 'path' | 'player' | 'goal' {
  if (row === 0 || row === SIZE - 1 || col === 0 || col === SIZE - 1) return 'wall';
  if (row === PLAYER_POS.row && col === PLAYER_POS.col) return 'player';
  if (row === GOAL_POS.row && col === GOAL_POS.col) return 'goal';
  return 'path';
}

export default function Maze() {
  return (
    <div style={{ display: 'inline-block', border: '2px solid #333', background: '#eee' }}>
      {Array.from({ length: SIZE }).map((_, row) => (
        <div key={row} style={{ display: 'flex' }}>
          {Array.from({ length: SIZE }).map((_, col) => (
            <MazeCell key={col} type={getCellType(row, col)} />
          ))}
        </div>
      ))}
    </div>
  );
}
