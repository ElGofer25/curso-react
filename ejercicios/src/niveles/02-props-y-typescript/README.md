# Nivel 02 · Props y TypeScript

**Qué vas a dominar:** diseñar la "API" de tus componentes, es decir, qué props reciben, cuáles son obligatorias y cómo se comunican padre e hijo. TypeScript será tu red de seguridad.

**Repaso previo:** `02-first-steps/src/shopping-cart/ItemCounter.tsx` (props con valores por defecto) y `03-gifs-app/src/gifs/components/PreviousSearches.tsx` (`React.FC`).

> Regla de oro: **los datos bajan por props, los avisos suben por funciones (callbacks).**

---

## E04 · Badge con variantes

**Objetivo:** usar *union types* para que TypeScript impida valores inválidos.

**Instrucciones**

1. Declara `type Variante = 'exito' | 'advertencia' | 'error' | 'info'`.
2. Crea un componente `Badge` con props `texto: string`, `variante?: Variante` (por defecto `'info'`) y `icono?: string` (un emoji).
3. Relaciona cada variante con su clase CSS mediante un objeto tipado como `Record<Variante, string>` (por ejemplo, `exito: 'badge-exito'`).
4. Si llega `icono`, píntalo antes del texto.
5. En el componente principal muestra los cuatro badges, uno sin `variante` para comprobar el valor por defecto.
6. **Experimento:** escribe `<Badge texto="x" variante="peligro" />` y lee el error de TypeScript en VS Code. Después bórralo.

**Comprueba en el navegador**

- [ ] Los cuatro colores aparecen correctamente.
- [ ] El badge sin `variante` se ve azul (info).
- [ ] VS Code subraya en rojo la variante inválida del experimento.

**Reto extra:** agrega la prop `tamano?: 'sm' | 'md' | 'lg'` y cambia `fontSize` con un `Record<..., number>`.

---

## E05 · Comunicación hijo → padre

**Objetivo:** *levantar el estado* (lifting state up). El padre guarda el dato y los hijos lo piden mediante callbacks.

**Instrucciones**

1. El componente principal guarda en un `useState` el color seleccionado (empieza con el primero de `colores`, que está en `datos.ts`).
2. Crea un componente hijo `MuestraDeColor` con props: `color: Color`, `seleccionado: boolean` y `onSeleccionar: (color: Color) => void`.
3. `MuestraDeColor` pinta un botón cuadrado con `style={{ backgroundColor: color.hex }}`. Si está seleccionado, ponle un borde grueso blanco.
4. Al hacer click, el hijo llama a `onSeleccionar(color)`. **El hijo no tiene estado propio.**
5. Debajo de la paleta, el padre muestra una vista previa grande con el color elegido y su nombre.

**Comprueba en el navegador**

- [ ] Solo una muestra a la vez tiene el borde de seleccionada.
- [ ] La vista previa cambia al hacer click en cualquier muestra.

<details>
<summary>💡 Pista</summary>

En el padre: `onSeleccionar={setColorSeleccionado}` funciona directamente, porque `setColorSeleccionado` ya es una función que recibe el nuevo valor. También puedes escribir `onSeleccionar={(c) => setColorSeleccionado(c)}`. Entiende por qué ambas son equivalentes.
</details>

**Reto extra:** agrega un segundo hijo `HistorialDeColores` que muestre los últimos 3 colores elegidos. ¿Dónde debe vivir ese estado? (Respuesta: en el padre, que es el ancestro común.)

---

## E06 · Componentes que extienden HTML

**Objetivo:** crear un `Boton` reutilizable que acepte **todas** las props de un `<button>` nativo, más las tuyas.

**Instrucciones**

1. Crea `Boton` con props de tipo `ComponentProps<'button'> & { variante?: 'primario' | 'peligro' | 'normal' }`.
2. Desestructura `{ variante = 'normal', className = '', children, ...resto }` y pasa `{...resto}` al `<button>`.
3. Combina tu clase con la que llegue de fuera: `` className={`btn ${claseDeVariante} ${className}`} ``.
4. En el componente principal úsalo con `onClick`, `disabled`, `type="submit"`, `title="..."` y `className="btn-sm"`. No tienes que declarar ninguna de esas props: ya vienen de `ComponentProps<'button'>`.
5. Muestra un contador de clicks para comprobar que `onClick` llega bien.

**Comprueba en el navegador**

- [ ] El botón deshabilitado no responde.
- [ ] Al pasar el mouse se ve el `title`.
- [ ] El botón con `className="btn-sm"` se ve pequeño **y** conserva su variante.

**Reto extra:** crea `CampoDeTexto` con `ComponentProps<'input'> & { etiqueta: string; error?: string }`, que pinte la etiqueta, el input y el error si existe. Lo usarás en el Nivel 04.
