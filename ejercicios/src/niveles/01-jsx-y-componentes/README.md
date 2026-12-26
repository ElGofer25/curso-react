# Nivel 01 · JSX y componentes

**Qué vas a dominar:** pensar la interfaz como funciones que reciben datos y devuelven JSX. Mostrar valores, listas y contenido condicional sin errores ni sorpresas.

**Repaso previo:** `02-first-steps/src/MyAwesomeApp.tsx` y `03-gifs-app/src/gifs/components/GifsList.tsx`.

**Datos:** todo lo que necesitas está en `datos.ts`. Impórtalo; no lo copies dentro del componente.

---

## E01 · Tarjeta de perfil

**Objetivo:** usar expresiones de JavaScript dentro de JSX y elegir la forma correcta de mostrar algo condicionalmente.

**Instrucciones**

1. Importa `perfil` desde `./datos`.
2. Muestra en una `.card`: nombre completo (nombre + apellido con un *template string*), puesto y **edad** calculada a partir de `anioNacimiento` y el año actual (`new Date().getFullYear()`).
3. Muestra las habilidades como una lista de `.badge`, usando `map` y una `key` adecuada.
4. Muestra un `.badge-exito` con "Disponible" o un `.badge-error` con "Ocupado" según `disponible` (ternario).
5. Muestra el sitio web **solo si existe** (`perfil.sitioWeb` es opcional).
6. Muestra "Proyectos publicados: N" **solo si N es mayor que 0**.

**Comprueba en el navegador**

- [ ] La edad cambia si modificas `anioNacimiento` en `datos.ts`.
- [ ] Si borras `sitioWeb` de los datos, el enlace desaparece sin dejar huecos.
- [ ] Con `proyectosPublicados: 0` **no** aparece nada (¡ni siquiera un `0` suelto!).

<details>
<summary>💡 Pista para el punto 6</summary>

Escribe primero `{perfil.proyectosPublicados && <p>...</p>}` y observa qué pasa con el valor `0`. React no pinta `false`, `null` ni `undefined`, pero **sí pinta el número 0**. Corrígelo con una comparación explícita (`> 0`) o con un ternario.
</details>

**Reto extra:** extrae la lista de habilidades a un componente `ListaDeHabilidades` (en el mismo archivo) que reciba `habilidades: string[]`.

---

## E02 · Catálogo de productos

**Objetivo:** dividir la interfaz en componentes pequeños y transformar datos antes de mostrarlos.

**Instrucciones**

1. Crea un componente `TarjetaDeProducto` que reciba **un** producto (tipa sus props con la interfaz `Producto` de `datos.ts` usando `import type`).
2. En el componente principal recorre `productos` y pinta una `TarjetaDeProducto` por cada uno, dentro de un `.grid`.
3. Formatea el precio como moneda mexicana: `new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio)`.
4. Si `stock === 0` muestra un `.badge-error` "Agotado"; si `stock < 5` muestra `.badge-advertencia` "Últimas N piezas"; en otro caso no muestres nada.
5. Arriba del catálogo muestra un resumen: total de productos y **valor total del inventario** (suma de `precio * stock`, usa `reduce`).
6. Si la lista está vacía, muestra el mensaje "No hay productos para mostrar" en lugar del grid.

**Comprueba en el navegador**

- [ ] Cada producto tiene su tarjeta y el precio se ve como `$1,299.00`.
- [ ] Los badges coinciden con el stock de cada producto.
- [ ] Cambia el import por `productosVacios` y aparece el mensaje de lista vacía.
- [ ] La consola del navegador **no** muestra el warning de `key`.

<details>
<summary>💡 Pista</summary>

Para el punto 4 puedes escribir una pequeña función `obtenerEtiquetaDeStock(stock)` que devuelva JSX o `null`. Las funciones que devuelven JSX son perfectamente válidas y a veces más legibles que ternarios anidados.
</details>

**Reto extra:** ordena los productos por precio de menor a mayor **sin modificar** el arreglo original (`toSorted` o `[...productos].sort(...)`).

---

## E03 · Componentes contenedores (`children`)

**Objetivo:** entender la prop especial `children` y crear componentes que "envuelven" contenido, como lo hacen las librerías de UI.

**Instrucciones**

1. Crea un componente `Panel` con props: `titulo: string`, `children: ReactNode` y `pie?: ReactNode`. Debe pintar una `.card` con el título en un `<h3>`, luego `children` y, solo si existe, el `pie` separado por una línea (`<hr />`).
2. Úsalo **tres veces** con contenido distinto: un párrafo, una lista de 3 elementos y otro `Panel` anidado dentro.
3. Crea un componente `Alerta` con props `tipo: 'exito' | 'error'` y `children`. Pinta el contenido con el badge del color correspondiente al inicio.
4. Usa `Alerta` dentro del `pie` de uno de los paneles.

**Comprueba en el navegador**

- [ ] Los tres paneles se ven iguales en estructura pero con contenido distinto.
- [ ] El panel sin `pie` no muestra la línea `<hr />`.
- [ ] El panel anidado se ve dentro del otro.

<details>
<summary>💡 Pista</summary>

`ReactNode` se importa como tipo: `import type { ReactNode } from 'react'`. Es el tipo de "cualquier cosa que React puede pintar": texto, números, JSX, arreglos, `null`...
</details>

**Reto extra:** agrega una prop `variante?: 'normal' | 'destacado'` a `Panel` que cambie el borde (usa `style` o una clase propia).
