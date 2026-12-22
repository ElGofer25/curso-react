# Ejercicios de React

Ruta de práctica para pasar de "conozco React" a dominarlo. Son 31 ejercicios en 12 niveles. Cada nivel se apoya en el anterior, y el último es un proyecto completo que los combina todos.

## Cómo usarlo

```bash
cd ejercicios
npm install      # solo la primera vez
npm run dev
```

Abre la URL que muestra la terminal. A la izquierda verás todos los ejercicios.

**Flujo de cada ejercicio:**

1. Lee el enunciado en el `README.md` del nivel (en VS Code: `Cmd + Shift + V` para la vista previa).
2. Abre el archivo `E##-Nombre.tsx` y reemplaza el contenido inicial con tu solución.
3. Comprueba en el navegador cada punto de **"Comprueba en el navegador"**.
4. Intenta el **reto extra**.
5. Pide una revisión: *"Revisa mi E05"*.

**Estructura:**

```
ejercicios/src/
  laboratorio/          ← la app que muestra los ejercicios (no necesitas tocarla)
  estilos-base.css      ← clases listas: .card .btn .badge .chip .input .grid...
  niveles/
    01-jsx-y-componentes/
      README.md         ← enunciados del nivel
      datos.ts          ← datos de prueba (como tu gifs.mock.ts)
      E01-TarjetaDePerfil.tsx
      ...
```

Cualquier archivo `niveles/<nivel>/E*.tsx` con un `export default` aparece en el menú automáticamente. Si quieres inventar tus propios ejercicios, crea un archivo nuevo con ese patrón.

Si un ejercicio lanza un error, verás un recuadro rojo en lugar de la pantalla en blanco, y el resto de la app sigue funcionando.

## Reglas para aprender de verdad

1. **Escribe todo a mano.** No copies de los README ni de otros ejercicios. Copiar te da la respuesta, pero no el aprendizaje.
2. **Equivócate a propósito.** Varios ejercicios incluyen un *experimento* que rompe algo. Hazlos: entender por qué falla vale más que hacerlo bien a la primera.
3. **No avances con dudas.** Si no puedes explicar con tus palabras por qué funciona tu solución, repítela.
4. **Abre la consola del navegador siempre** (`Cmd + Option + J`). React te avisa de muchos errores ahí.
5. **Repite.** Una semana después, borra un ejercicio que ya hiciste y vuelve a hacerlo sin mirar.
6. **`npm run lint` y `npm run build` sin errores** antes de dar un nivel por terminado.

## Ruta

| Nivel | Tema | Ejercicios | Relación con el curso |
| --- | --- | --- | --- |
| 01 | JSX y componentes | E01 Tarjeta de perfil · E02 Catálogo de productos · E03 Componentes contenedores | Repaso de `02-first-steps` |
| 02 | Props y TypeScript | E04 Badge con variantes · E05 Comunicación hijo-padre · E06 Componentes que extienden HTML | Componentes de `03-gifs-app` |
| 03 | Estado con `useState` | E07 Contador avanzado · E08 Estado con objetos · E09 Lista de tareas · E10 Estado derivado | `ItemCounter`, búsquedas previas |
| 04 | Eventos y formularios | E11 Inputs controlados · E12 Formulario de registro · E13 Buscador con historial | `SearchBar` de gifs-app |
| 05 | Efectos con `useEffect` | E14 Reloj y temporizador · E15 Sincronizar con el navegador · E16 Peticiones HTTP · E17 Búsqueda con debounce | Peticiones a Giphy |
| 06 | Referencias con `useRef` | E18 Referencias al DOM · E19 Cronómetro con ref | |
| 07 | Custom hooks | E20 Mis primeros hooks · E21 `useFetch` genérico | `useGifs` |
| 08 | `useReducer` | E22 Carrito con reducer · E23 Formulario por pasos | |
| 09 | Context | E24 Tema claro/oscuro · E25 Sesión de usuario | |
| 10 | Rendimiento | E26 `memo` y `useCallback` · E27 Carga diferida y transiciones | React Compiler |
| 11 | React 19 y patrones | E28 Acciones de formulario · E29 Error Boundaries y Portals · E30 Componentes compuestos | |
| 12 | Proyecto final | E31 Tienda | Todo lo anterior |

**Ritmo sugerido:** un nivel por semana, a la par del curso. Los niveles 01 a 04 refuerzan lo que ya viste; del 05 en adelante te adelantas al curso o lo profundizas.

## Mi progreso

- [ ] Nivel 01 · JSX y componentes
- [ ] Nivel 02 · Props y TypeScript
- [ ] Nivel 03 · Estado con `useState`
- [ ] Nivel 04 · Eventos y formularios
- [ ] Nivel 05 · Efectos con `useEffect`
- [ ] Nivel 06 · Referencias con `useRef`
- [ ] Nivel 07 · Custom hooks
- [ ] Nivel 08 · `useReducer`
- [ ] Nivel 09 · Context
- [ ] Nivel 10 · Rendimiento
- [ ] Nivel 11 · React 19 y patrones
- [ ] Nivel 12 · Proyecto final

## Diferencias con los otros proyectos

- **Sin React Compiler:** a propósito, para que en el Nivel 10 veas los problemas de rendimiento que el compilador resuelve solo. Más detalles en `vite.config.ts`.
- **APIs públicas sin llave:** [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) y [dummyjson.com](https://dummyjson.com). No necesitas registrarte.
