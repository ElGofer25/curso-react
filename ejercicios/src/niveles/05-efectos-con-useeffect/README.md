# Nivel 05 · Efectos con `useEffect`

**Qué vas a dominar:** sincronizar tu componente con lo que está **fuera de React**: temporizadores, el navegador, `localStorage` y APIs. Y la parte que casi todos olvidan: **la limpieza (cleanup)**.

**Repaso previo:** sección 3 de Hooks en `02-first-steps/src/Apuntes/Apuntes.md`.

```tsx
useEffect(() => {
  // 1. Se ejecuta DESPUÉS de pintar
  const id = setInterval(...);

  return () => {
    // 2. Limpieza: antes del siguiente efecto y al desmontar
    clearInterval(id);
  };
}, [dependencias]); // 3. Cuándo volver a ejecutarse
```

| Dependencias | Se ejecuta... |
| --- | --- |
| sin arreglo | después de **cada** render (casi nunca lo quieres) |
| `[]` | una vez al montar |
| `[a, b]` | al montar y cada vez que cambie `a` o `b` |

> ⚠️ **StrictMode** (activado en `main.tsx`) monta, desmonta y vuelve a montar cada componente en desarrollo. Si tu efecto falla al ejecutarse dos veces, **te falta la limpieza**. Es una ayuda, no un bug.

> 🧭 Antes de escribir un `useEffect` pregúntate: *¿estoy sincronizando con algo externo?* Si solo calculas datos a partir del estado, no necesitas un efecto (Nivel 03, E10).

---

## E14 · Reloj y temporizador

**Objetivo:** intervalos con limpieza correcta.

**Instrucciones**

1. **Reloj:** muestra la hora actual (`toLocaleTimeString('es-MX')`) actualizada cada segundo con `setInterval` dentro de un `useEffect` con `[]`.
2. **Experimento:** quita el `return () => clearInterval(id)` y agrega un `console.log` dentro del intervalo. Revisa la consola: ¿cuántos logs ves por segundo? Vuelve a poner la limpieza.
3. **Temporizador:** input numérico para elegir segundos, con botones Iniciar / Pausar / Reiniciar.
4. El efecto del temporizador solo debe correr mientras `activo === true` (inclúyelo en las dependencias).
5. Al llegar a 0, se detiene solo y muestra "⏰ ¡Tiempo!".
6. Muestra el tiempo como `mm:ss` (`String(n).padStart(2, '0')`).

**Comprueba en el navegador**

- [ ] Sin limpieza, ves logs duplicados (StrictMode creó dos intervalos).
- [ ] Pausar y reanudar continúa desde donde se quedó.
- [ ] El temporizador nunca llega a números negativos.
- [ ] Si cambias de ejercicio en el menú, la consola deja de mostrar logs: el intervalo se limpió al desmontar.

---

## E15 · Sincronizar con el navegador

**Objetivo:** usar las APIs del navegador (`document`, `window`, `localStorage`) y limpiar listeners.

**Instrucciones**

1. **Título de la pestaña:** un contador de "mensajes sin leer" con botones +1 y "Marcar como leídos". Sincroniza `document.title` con `(N) Mensajes` (o solo `Mensajes` si N es 0). Al desmontar, restaura el título original.
2. **Tamaño de ventana:** muestra el ancho y alto de la ventana en vivo. Usa `addEventListener('resize', ...)` y quítalo en la limpieza.
3. **Conexión:** muestra un badge "🟢 En línea" / "🔴 Sin conexión" escuchando los eventos `online` y `offline` (pruébalo en DevTools → Network → Offline).
4. **Nota persistente:** un `<textarea>` cuyo contenido sobreviva a recargar la página:
   - Lee el valor inicial con **inicialización perezosa**: `useState(() => localStorage.getItem('nota') ?? '')`.
   - Guarda en un efecto que dependa de `[nota]`.

**Comprueba en el navegador**

- [ ] El título de la pestaña cambia con el contador y se restaura al ir a otro ejercicio.
- [ ] El ancho se actualiza al redimensionar la ventana.
- [ ] La nota sigue ahí después de recargar (Cmd + R).

<details>
<summary>💡 ¿Por qué `useState(() => ...)` y no `useState(localStorage.getItem(...))`?</summary>

Con la función, la lectura se hace **solo en el primer render**. Sin ella, se ejecuta en **cada** render aunque el resultado se ignore. En este caso es barato, pero acostúmbrate al patrón para cálculos costosos.
</details>

---

## E16 · Peticiones HTTP

**Objetivo:** el ciclo completo de una petición: carga, éxito y error, además de evitar *race conditions*.

**API:** `https://jsonplaceholder.typicode.com` (gratis, sin llave). Los tipos están en `datos.ts`.

**Instrucciones**

1. Al montar, pide `/users` y muestra la lista de nombres. Maneja tres estados: `cargando`, `error` y `usuarios`.
2. Mientras carga muestra "Cargando...". Si falla, muestra el error y un botón "Reintentar".
3. Recuerda: `fetch` **no** lanza error con un 404. Revisa `respuesta.ok` y lanza el error tú mismo.
4. Al hacer click en un usuario, guarda su `id` y pide `/posts?userId=ID`. Muestra sus títulos.
5. Usa un `AbortController` en el efecto de los posts y llama a `controller.abort()` en la limpieza. Ignora el `AbortError` en el `catch`.
6. **Prueba de errores:** cambia temporalmente la URL por `/userss` y comprueba que ves tu mensaje de error.

**Comprueba en el navegador**

- [ ] En DevTools → Network ves la petición de usuarios y una por cada usuario clickeado.
- [ ] Con Network → "Slow 4G", haz click rápido en 3 usuarios: se muestran los posts del **último**, nunca los de otro.
- [ ] La URL mala muestra tu mensaje de error y "Reintentar" funciona.

<details>
<summary>💡 Estructura sugerida del efecto</summary>

```ts
useEffect(() => {
  if (usuarioId === null) return;
  const controller = new AbortController();

  const cargar = async () => {
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const datos: Post[] = await res.json();
      setPosts(datos);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Error desconocido');
    }
  };

  cargar();
  return () => controller.abort();
}, [usuarioId]);
```
</details>

---

## E17 · Búsqueda con debounce

**Objetivo:** no hacer una petición por cada tecla. Este es el patrón que usan los buscadores reales.

**API:** `https://dummyjson.com/products/search?q=TERMINO` (responde `{ products: [...] }`).

**Instrucciones**

1. Input controlado `termino`.
2. Un estado `terminoDebounced` que se actualiza **500 ms después** de la última tecla: un efecto con `setTimeout` que depende de `[termino]` y lo cancela con `clearTimeout` en la limpieza.
3. Otro efecto que depende de `[terminoDebounced]` hace la petición (con `AbortController`, como en E16).
4. No busques si el término tiene menos de 2 caracteres.
5. Muestra un contador "Peticiones realizadas: N" para **ver** el ahorro.
6. Muestra los resultados con título, precio e imagen miniatura (`thumbnail`).

**Comprueba en el navegador**

- [ ] Al escribir "phone" rápido, el contador sube **1**, no 5.
- [ ] Si borras todo el texto, se limpian los resultados.
- [ ] Network solo muestra peticiones de los términos finales.

**Reto extra:** muestra "Buscando..." solo mientras hay una petición en curso, no mientras esperas el debounce.
