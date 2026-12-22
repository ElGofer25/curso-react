import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Laboratorio } from './laboratorio/Laboratorio.tsx'
import './estilos-base.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Laboratorio />
  </StrictMode>,
)
