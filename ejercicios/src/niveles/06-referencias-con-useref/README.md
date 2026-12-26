# Nivel 06 · Referencias con `useRef`

**Qué vas a dominar:** los dos usos de `useRef`:

1. **Acceder al DOM:** enfocar, hacer scroll o medir elementos.
2. **Memoria que no repinta:** guardar valores entre renders (ids de intervalos, valores anteriores) sin provocar renders nuevos.

**Repaso previo:** secciones 4 y 5 de Hooks en `02-first-steps/src/Apuntes/Apuntes.md`.

| | `useState` | `useRef` | variable normal |
| --- | --- | --- | --- |
| ¿Sobrevive a un render? | ✅ | ✅ | ❌ (se reinicia) |
| ¿Cambiarla repinta? | ✅ | ❌ | ❌ |

> ⚠️ No leas ni escribas `ref.current` **durante el render** (en el `return`). Hazlo en eventos o efectos.

---

## E18 · Referencias al DOM

**Objetivo:** manipular elementos reales del DOM cuando React no ofrece una forma declarativa.

**Instrucciones**

1. **Autofocus:** un input que reciba el foco automáticamente al montar el componente (`useRef<HTMLInputElement>(null)` + `useEffect` + `ref.current?.focus()`).
2. **Enfocar al fallar:** un mini formulario con un campo "Código" (6 caracteres). Si al enviar es inválido, muestra el error **y** devuelve el foco al input.
3. **Scroll:** una lista de 50 mensajes dentro de una caja con `height: 200px; overflow-y: auto`. Botones "Ir al inicio" e "Ir al final" con `scrollIntoView({ behavior: 'smooth' })`.
4. **Medir:** una caja cuyo ancho cambia con un `<input type="range">`. Muestra el ancho **real** en píxeles leído con `ref.current.getBoundingClientRect().width` (dentro de un efecto).

**Comprueba en el navegador**

- [ ] Al entrar al ejercicio, el cursor ya está en el primer input.
- [ ] Un código inválido regresa el foco al campo.
- [ ] Los botones de scroll se desplazan suavemente.

**Reto extra:** al agregar un mensaje nuevo a la lista, haz scroll automático al final (como en un chat).

---

## E19 · Cronómetro con `useRef`

**Objetivo:** entender por qué el id de un intervalo va en un ref y no en el estado ni en una variable.

**Instrucciones**

1. Cronómetro con Iniciar, Pausar, Vuelta y Reiniciar. Muestra `mm:ss.cc` (centésimas).
2. Usa `Date.now()` para calcular el tiempo transcurrido (los intervalos no son exactos). Guarda el **momento de inicio** en un ref.
3. Guarda el id del `setInterval` en `intervaloRef`. Pausar llama a `clearInterval(intervaloRef.current)`.
4. "Vuelta" agrega el tiempo actual a una lista de vueltas (eso sí va en el estado: se muestra en pantalla).
5. Limpia el intervalo al desmontar (efecto con `[]` y cleanup).
6. **Experimento A:** cambia `intervaloRef` por una variable normal (`let intervalo`). ¿Funciona Pausar? ¿Por qué?
7. **Experimento B:** cuenta cuántas veces se renderiza el cronómetro: un ref `rendersRef` que se incrementa en un efecto **sin arreglo de dependencias** y hace `console.log('Renders:', rendersRef.current)`. Va a la consola y no a la pantalla, porque leer un ref durante el render rompe la regla de arriba. ¿Cuántos renders hay por segundo con el cronómetro corriendo?

**Comprueba en el navegador**

- [ ] Pausar y reanudar no reinicia el tiempo.
- [ ] Con la variable normal, Pausar no detiene el cronómetro: puedes explicar por qué.
- [ ] Las vueltas se listan en orden.

<details>
<summary>💡 ¿Por qué falla la variable normal?</summary>

Cada render ejecuta de nuevo toda la función del componente. `let intervalo` se vuelve a crear en `undefined`, así que al pausar ya no tienes el id que guardaste en un render anterior. El ref es la "caja" que React conserva entre renders.
</details>
