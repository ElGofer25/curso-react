import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A diferencia de 03-gifs-app, aquí NO activamos el React Compiler.
// El compilador memoriza componentes automáticamente y eso ocultaría
// lo que practicas en el Nivel 10 (memo, useMemo, useCallback).
export default defineConfig({
  plugins: [react()],
})
