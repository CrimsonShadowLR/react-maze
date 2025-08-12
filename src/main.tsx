import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Maze from './components/Maze.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Maze />
  </StrictMode>,
)
