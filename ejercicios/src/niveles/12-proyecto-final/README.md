# Nivel 12 · Proyecto final: Tienda

**Objetivo:** construir una app completa **sin instrucciones paso a paso**, combinando todo lo anterior. Aquí demuestras que lo dominas.

**API:** [dummyjson.com/docs/products](https://dummyjson.com/docs/products)

| Endpoint | Uso |
| --- | --- |
| `GET /products?limit=12&skip=0` | catálogo paginado |
| `GET /products/search?q=phone` | búsqueda |
| `GET /products/categories` | lista de categorías (`{ slug, name }`) |
| `GET /products/category/{slug}` | productos de una categoría |
| `GET /products/{id}` | detalle |

**Estructura:** el punto de entrada es `E31-Tienda.tsx`. Organiza todo lo demás dentro de `tienda/` como en `03-gifs-app`: `components/`, `hooks/`, `context/`, `types/` y `helpers/`. Tú decides la división de componentes; esa decisión es parte del ejercicio.

---

## E31 · Tienda

### Requisitos obligatorios

- [ ] **Catálogo** en cuadrícula con imagen, título, precio formateado y calificación.
- [ ] **Búsqueda con debounce** (E17), usando tu `useFetch` (E21) o un hook `useProductos` propio.
- [ ] **Filtro por categoría** con chips. La búsqueda y la categoría no se pisan: define qué pasa si se usan juntas y documenta tu decisión en un comentario.
- [ ] **Paginación:** Anterior / Siguiente y "Página N de M", calculado con `total` y `limit`.
- [ ] **Estados de carga y error** en todas las peticiones, con botón Reintentar.
- [ ] **Carrito** con `useReducer` (E22) y expuesto con Context (E25): agregar desde el catálogo, cambiar cantidades, total, y un badge con el número de artículos en la barra superior.
- [ ] **Favoritos** que persisten en `localStorage` (E20).
- [ ] **Modal de detalle** con Portal (E29): al hacer click en un producto se pide `/products/{id}` y se muestra la galería de imágenes.
- [ ] **Cero errores** en `npm run lint` y `npm run build`.

### Requisitos de calidad (lo que distingue a un experto)

- [ ] Ningún componente pasa de ~100 líneas.
- [ ] No hay estado duplicado: todo lo que se puede calcular, se calcula.
- [ ] Todos los efectos tienen limpieza cuando la necesitan.
- [ ] Todas las respuestas de la API están tipadas con interfaces.
- [ ] Ningún `any`.

### Extras opcionales

- [ ] El estado de búsqueda, categoría y página vive en la URL (`?q=...&page=2`) y sobrevive al recargar.
- [ ] El modal de detalle se carga con `lazy`.
- [ ] Tests con Vitest para el reducer del carrito y los helpers.
- [ ] Skeletons (rectángulos grises animados) en lugar de "Cargando...".

> Cuando termines, pídele a Claude que revise tu código como lo haría un *code review* en una empresa.
