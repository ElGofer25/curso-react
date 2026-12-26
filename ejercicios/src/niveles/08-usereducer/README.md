# Nivel 08 · `useReducer`

**Qué vas a dominar:** manejar estado complejo, con varias piezas relacionadas y muchas formas de cambiarlo, en un solo lugar predecible y fácil de probar.

```ts
const [estado, dispatch] = useReducer(reducer, estadoInicial);
dispatch({ type: 'agregar', producto });

function reducer(estado: Estado, accion: Accion): Estado {
  switch (accion.type) {
    case 'agregar': return { ...estado, /* nuevo estado */ };
    // ...
  }
}
```

**¿Cuándo usarlo en lugar de `useState`?** Cuando varias piezas de estado cambian juntas, cuando el siguiente estado depende del anterior de formas complejas, o cuando quieres probar la lógica sin la interfaz.

> El reducer debe ser una **función pura**: sin `fetch`, sin `Math.random()`, sin `Date.now()`, sin mutar nada. Recibe estado y acción y devuelve un estado nuevo.

---

## E22 · Carrito con reducer

**Objetivo:** tu carrito de `02-first-steps`, pero a nivel profesional.

**Instrucciones**

1. Define las acciones como una **unión discriminada**:
   ```ts
   type Accion =
     | { type: 'agregar'; producto: Producto }
     | { type: 'quitar'; id: number }
     | { type: 'cambiarCantidad'; id: number; cantidad: number }
     | { type: 'vaciar' };
   ```
2. Estado: `{ items: ItemCarrito[] }`, donde `ItemCarrito = { producto: Producto; cantidad: number }`.
3. Reglas del reducer:
   - `agregar` un producto que ya existe **suma 1** a su cantidad, no lo duplica;
   - `cambiarCantidad` a 0 o menos lo elimina;
   - la cantidad no puede superar el `stock` del producto.
4. Escribe el reducer **fuera** del componente (o en un archivo `carritoReducer.ts`).
5. Interfaz: a la izquierda el catálogo (`productos` del Nivel 01) con botón "Agregar"; a la derecha el carrito con +/−, quitar, vaciar y el total.
6. Subtotal, número de artículos y total se **calculan** a partir de `items` (estado derivado).
7. Agrega `default: return estado;` al `switch` y comprueba que TypeScript te ayuda: escribe `dispatch({ type: 'borrar' })` y lee el error.

**Comprueba en el navegador**

- [ ] Agregar dos veces el mismo producto deja cantidad 2, no dos filas.
- [ ] No puedes superar el stock (el + se deshabilita).
- [ ] El total siempre coincide con los items.

**Reto extra (testing):** escribe `carritoReducer.test.ts` con Vitest, como en `02-first-steps`. Un reducer puro es lo más fácil de probar: no necesita renderizar nada. Tendrás que instalar `vitest` en este proyecto.

---

## E23 · Formulario por pasos (wizard)

**Objetivo:** modelar un flujo con varias pantallas, validaciones y navegación.

**Instrucciones**

1. Tres pasos: **1. Datos personales** (nombre, email), **2. Dirección** (calle, ciudad, CP), **3. Confirmación** (resumen de todo).
2. Estado del reducer: `{ paso: 1 | 2 | 3; datos: {...}; errores: Record<string, string>; enviado: boolean }`.
3. Acciones: `actualizarCampo`, `siguiente`, `anterior`, `enviar` y `reiniciar`.
4. `siguiente` **valida el paso actual** dentro del reducer. Si hay errores, los guarda y no avanza.
5. Indicador de progreso arriba (●──○──○) que muestre el paso actual.
6. En el paso 3, "Enviar" marca `enviado: true` y muestra un mensaje de éxito con un botón "Empezar de nuevo".

**Comprueba en el navegador**

- [ ] No se puede avanzar con campos vacíos o inválidos.
- [ ] "Anterior" conserva lo que ya escribiste.
- [ ] El resumen del paso 3 muestra todos los datos.
