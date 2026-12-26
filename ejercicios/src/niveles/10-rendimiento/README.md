# Nivel 10 · Rendimiento

**Qué vas a dominar:** **por qué** se re-renderiza un componente, cómo medirlo y las herramientas para evitarlo: `memo`, `useMemo`, `useCallback`, `lazy` + `Suspense`, `useTransition` y `useDeferredValue`.

**Antes de empezar:** instala la extensión **React Developer Tools** en tu navegador. Usarás la pestaña **Profiler** y la opción *"Highlight updates when components render"* (en ⚙️ de Components).

> 📌 **Sobre el React Compiler:** tus proyectos `02-first-steps` y `03-gifs-app` tienen activado `babel-plugin-react-compiler`, que aplica `memo`, `useMemo` y `useCallback` **automáticamente**. Este proyecto de ejercicios **no** lo tiene a propósito, para que veas el problema y la solución a mano. Entender esto te permite saber qué hace el compilador por ti y detectar cuándo no puede hacerlo.

> Regla práctica: **primero mide, luego optimiza.** La mayoría de los renders son baratos.

---

## E26 · `memo`, `useMemo` y `useCallback`

**Objetivo:** provocar un problema de rendimiento real, medirlo y resolverlo paso a paso.

**Instrucciones**

1. El componente principal tiene un input `nota` (un texto cualquiera) y una lista `ListaPesada` que recibe los `empleados` de `datos.ts` (3,000).
2. Dentro de `ListaPesada` filtra por departamento y ordena por salario. Para hacerlo más lento, usa la función `operacionCostosa()` de `datos.ts` en cada render.
3. **Mide:** escribe en el input `nota`. ¿Se siente lento? Abre el Profiler, graba mientras escribes y mira cuánto tarda `ListaPesada`.
4. **Paso A:** envuelve `ListaPesada` con `memo`. ¿Mejoró? Si le pasas un callback `onSeleccionar={(id) => ...}`, **no** mejora. ¿Por qué?
5. **Paso B:** envuelve el callback con `useCallback`. Ahora sí debería mejorar.
6. **Paso C:** agrega un filtro por departamento (select) **en el padre** y calcula la lista filtrada con `useMemo`, con las dependencias correctas.
7. Pon un `console.log('render ListaPesada')` para verificar cada paso.

**Comprueba en el navegador**

- [ ] Antes: cada tecla en `nota` imprime "render ListaPesada".
- [ ] Solo con `memo` + callback en línea: sigue imprimiendo.
- [ ] Con `memo` + `useCallback`: escribir en `nota` ya no la re-renderiza.
- [ ] Cambiar el departamento **sí** la re-renderiza (y está bien).

<details>
<summary>💡 ¿Por qué falla memo con un callback en línea?</summary>

`memo` compara las props con `Object.is`. Una función creada en el cuerpo del componente es **una función nueva en cada render**, así que la prop "cambió" aunque haga lo mismo. `useCallback` devuelve la misma función mientras no cambien sus dependencias.
</details>

---

## E27 · Carga diferida y transiciones

**Objetivo:** mantener la interfaz fluida con React concurrente.

**Instrucciones**

1. **`lazy` + `Suspense`:** crea `componentes/PanelDeEstadisticas.tsx` (con `export default`). Cárgalo con `const Panel = lazy(() => import('./componentes/PanelDeEstadisticas'))` solo cuando el usuario presione "Mostrar estadísticas". Envuélvelo en `<Suspense fallback={<p>Cargando panel...</p>}>`.
2. Comprueba en DevTools → Network (filtro JS) que el archivo del panel se descarga **solo al presionar el botón**.
3. **`useTransition`:** un input que filtra los 3,000 empleados. Actualiza el texto del input normalmente y el filtro dentro de `startTransition(() => setFiltro(valor))`. Muestra "Actualizando..." con `isPending` y baja la opacidad de la lista mientras tanto.
4. **`useDeferredValue`:** haz otra versión del mismo buscador usando `const filtroDiferido = useDeferredValue(texto)` en lugar de la transición. Compara.
5. Para notar la diferencia: en DevTools → Performance, activa CPU throttling **6×**.

**Comprueba en el navegador**

- [ ] El chunk del panel no se descarga al cargar la página.
- [ ] Con throttling, el input con transición responde al teclear aunque la lista tarde.
- [ ] Puedes explicar cuándo usarías `useTransition` (controlas el `set`) y cuándo `useDeferredValue` (recibes el valor por props).
