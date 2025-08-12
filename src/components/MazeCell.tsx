type MazeCellType = 'wall' | 'path' | 'player' | 'goal';

interface MazeCellProps {
  type: MazeCellType;
}

const cellColors: Record<MazeCellType, string> = {
  wall: '#fff',      // white
  path: '#2196f3',  // blue
  player: '#f44336',// red
  goal: '#4caf50',  // green
};

export default function MazeCell({ type }: MazeCellProps) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        backgroundColor: cellColors[type],
        border: '1px solid #ccc',
        boxSizing: 'border-box',
        display: 'inline-block',
      }}
    />
  );
}
