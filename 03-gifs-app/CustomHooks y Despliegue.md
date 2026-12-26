## Introducción. Temas puntuales
1. Custom Hooks - Hooks personalizados
2. DevTools de React
3. useRef - Hook propio de React
4. Generar versión de producción
5. Separación de responsabilidades

### 📝 Apunte

**La idea que une la sección.** Un componente se vuelve difícil de leer cuando mezcla lo que se ve con cómo funciona. Aquí se aprende a sacar esa lógica a custom hooks, a inspeccionar la app y a prepararla para publicarla.

**Separación de responsabilidades.** Cada pieza se encarga de una sola cosa, así sabes dónde buscar cuando algo falla. El proyecto ya lo hace en parte:

| Pieza | Responsabilidad | Ejemplo |
|---|---|---|
| Componente | Qué se ve | `GifsList` |
| Custom hook | Estado y lógica | `useGifs` (todavía no existe) |
| Acción | Pedir y convertir datos | `getGifsByQuery` |
| Configuración de la API | URL base y API key | `giphyApi` |

Hoy `GifsApp` tiene dos trabajos: pinta la interfaz y además maneja los estados y la búsqueda. Ese segundo trabajo es el que puede pasar a un hook.

**Qué es un custom hook.** Es una función tuya que usa otros hooks, como `useState` o `useEffect`, para agrupar lógica. Sirve para dejar los componentes más simples y para reutilizar esa lógica en otros.

```tsx
// gifs/hooks/useGifs.ts
export const useGifs = () => {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);

  const handleSearch = async (query: string = '') => {
    // la misma lógica que hoy está en GifsApp
  };

  return { gifs, previousTerms, handleSearch };
};
```

```tsx
// GifsApp.tsx: solo pide lo que necesita y lo pinta
const { gifs, previousTerms, handleSearch } = useGifs();
```

- Su nombre empieza con `use`. Así React y ESLint saben que deben aplicarle las reglas de los hooks.
- Los hooks se llaman en el nivel superior del componente o del hook, no dentro de un `if`, un ciclo o una función como `handleSearch`.
- Un componente devuelve interfaz; un hook devuelve datos y funciones.

⚠️ Un custom hook comparte la **lógica**, no el **estado**. Si dos componentes llaman a `useGifs()`, cada uno tiene su propia lista de gifs.

**`useRef`.** Es un hook que viene con React. Guarda un valor entre renders en su propiedad `.current`, y cambiarlo **no** vuelve a pintar el componente.

| | `useState` | `useRef` |
|---|---|---|
| Conserva el valor entre renders | Sí | Sí |
| Al cambiar, vuelve a pintar | Sí | No |
| Se usa para | Lo que se ve en pantalla | Elementos del DOM y datos internos, como el id de un temporizador |

Un uso común es acceder a un elemento, por ejemplo para enfocar el buscador:

```tsx
const inputRef = useRef<HTMLInputElement>(null);

const handleFocus = () => {
  inputRef.current?.focus();
};

<input ref={inputRef} />
```

⚠️ Si el valor debe verse en pantalla, usa `useState`. Con `useRef` cambiaría, pero la pantalla no se enteraría.

**DevTools de React.** Es una extensión del navegador que agrega dos pestañas a las herramientas de desarrollo:

- **Components:** muestra el árbol de componentes con sus props, estados y hooks. Sirve para comprobar, por ejemplo, si `gifs` se llenó después de buscar.
- **Profiler:** graba qué componentes se pintaron y cuánto tardaron. Sirve para encontrar lentitud.

**Versión de producción.** `npm run dev` es para programar. Para publicar se genera una versión optimizada:

```bash
npm run build    # revisa los tipos y crea la carpeta dist/
npm run preview  # abre dist/ en tu computadora para probarla
```

`dist/` contiene HTML, CSS y JavaScript ya listos para el navegador. **Desplegar** es subir esa carpeta a un servicio de hosting. No se sube a git, porque se puede volver a generar.

- Si TypeScript encuentra un error, como un import sin usar en este proyecto, `npm run build` se detiene aunque `npm run dev` funcione.
- Las variables `VITE_` se copian al código al hacer el build. Si el hosting es quien lo genera, hay que configurar ahí `VITE_GIPHY_API_KEY`, porque tu `.env` no está en el repositorio.

> 🏋️ **Practica:** E18 (Referencias al DOM), E19 (Cronómetro con `useRef`) y E20 (Mis primeros hooks).
