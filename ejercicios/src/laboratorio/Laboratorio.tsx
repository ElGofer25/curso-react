// ─────────────────────────────────────────────────────────────────────────────
// Contenedor de los ejercicios. NO necesitas modificar este archivo.
//
// Busca automáticamente todos los archivos `niveles/<nivel>/E*.tsx` y los muestra
// en la barra lateral. Para agregar un ejercicio nuevo basta con crear el archivo
// y exportar el componente con `export default`.
//
// Al terminar el Nivel 07 vuelve a leerlo: deberías entender cada línea.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState, type ComponentType } from 'react'
import { LimiteDeErrores } from './LimiteDeErrores'
import './laboratorio.css'

const modulos = import.meta.glob<{ default: ComponentType }>('../niveles/*/E*.tsx', {
  eager: true,
})

const TITULOS_DE_NIVEL: Record<string, string> = {
  '01': 'JSX y componentes',
  '02': 'Props y TypeScript',
  '03': 'Estado con useState',
  '04': 'Eventos y formularios',
  '05': 'Efectos con useEffect',
  '06': 'Referencias con useRef',
  '07': 'Custom hooks',
  '08': 'useReducer',
  '09': 'Context',
  '10': 'Rendimiento',
  '11': 'React 19 y patrones',
  '12': 'Proyecto final',
}

interface Ejercicio {
  id: string
  carpeta: string
  codigo: string
  titulo: string
  Componente: ComponentType
}

// "E01-TarjetaDePerfil" → { codigo: "E01", titulo: "Tarjeta de perfil" }
const separarNombre = (archivo: string) => {
  const [codigo, nombre = ''] = archivo.split('-')
  const palabras = nombre
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .toLowerCase()
  return { codigo, titulo: palabras.charAt(0).toUpperCase() + palabras.slice(1) }
}

const ejercicios: Ejercicio[] = Object.entries(modulos)
  .map(([ruta, modulo]) => {
    const [, carpeta, archivo] = ruta.match(/niveles\/([^/]+)\/([^/]+)\.tsx$/) ?? []
    return {
      id: `${carpeta}/${archivo}`,
      carpeta,
      ...separarNombre(archivo),
      Componente: modulo.default,
    }
  })
  .sort((a, b) => a.id.localeCompare(b.id))

const niveles = [...new Set(ejercicios.map((e) => e.carpeta))]

const leerHash = () => decodeURIComponent(window.location.hash.slice(1))

export const Laboratorio = () => {
  const [idActual, setIdActual] = useState(leerHash)

  // Mantiene el ejercicio seleccionado en la URL (#01-jsx.../E01-...),
  // así al recargar la página no pierdes dónde estabas.
  useEffect(() => {
    const alCambiarHash = () => setIdActual(leerHash())
    window.addEventListener('hashchange', alCambiarHash)
    return () => window.removeEventListener('hashchange', alCambiarHash)
  }, [])

  const actual = ejercicios.find((e) => e.id === idActual)

  return (
    <div className="lab">
      <nav className="lab-menu">
        <a href="#" className="lab-logo">⚛️ Ejercicios de React</a>
        {niveles.map((carpeta) => {
          const numero = carpeta.slice(0, 2)
          return (
            <div key={carpeta} className="lab-nivel">
              <p className="lab-nivel-titulo">
                Nivel {numero} · {TITULOS_DE_NIVEL[numero] ?? carpeta}
              </p>
              {ejercicios
                .filter((e) => e.carpeta === carpeta)
                .map((e) => (
                  <a
                    key={e.id}
                    href={`#${e.id}`}
                    className={e.id === idActual ? 'lab-enlace activo' : 'lab-enlace'}
                  >
                    <span className="lab-codigo">{e.codigo}</span> {e.titulo}
                  </a>
                ))}
            </div>
          )
        })}
      </nav>

      <main className="lab-contenido">
        {actual ? (
          <>
            <header className="lab-encabezado">
              <h1>
                {actual.codigo} · {actual.titulo}
              </h1>
              <p className="muted">
                Enunciado: <code>src/niveles/{actual.carpeta}/README.md</code> · Código:{' '}
                <code>src/niveles/{actual.id}.tsx</code>
              </p>
            </header>
            {/* key={actual.id} hace que el límite de errores se reinicie al cambiar de ejercicio */}
            <LimiteDeErrores key={actual.id}>
              <actual.Componente />
            </LimiteDeErrores>
          </>
        ) : (
          <div className="lab-bienvenida">
            <h1>Bienvenido 👋</h1>
            <p>Elige un ejercicio en el menú de la izquierda.</p>
            <p className="muted">
              Lee primero <code>ejercicios/README.md</code>: ahí está la ruta completa y las reglas
              para sacarle provecho.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
