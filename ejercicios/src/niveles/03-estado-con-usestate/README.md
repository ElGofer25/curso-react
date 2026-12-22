# Nivel 03 · Estado con `useState`

**Qué vas a dominar:** la memoria de un componente. Cómo actualizarla sin errores (inmutabilidad), cuándo usar la forma con función (`set(prev => ...)`) y qué **no** debe guardarse en el estado.

**Repaso previo:** tus apuntes de Hooks en `02-first-steps/src/Apuntes/Apuntes.md` (secciones 0 a 2).

> Tres ideas para todo el nivel:
> 1. `setAlgo(valor)` **no cambia la variable al instante**: programa un nuevo render.
> 2. Nunca modifiques el estado directamente (`push`, `obj.x = ...`). Crea una copia nueva.
> 3. Si un dato se puede **calcular** a partir de otro estado o props, no lo guardes en el estado.

---

## E07 · Contador avanzado

**Objetivo:** dominar las actualizaciones basadas en el valor anterior y los límites.

**Instrucciones**

1. Crea un componente `Contador` con props `inicial = 0`, `minimo = 0`, `maximo = 10` y `paso = 1`.
2. Botones: `-paso`, `+paso` y "Reiniciar" (vuelve a `inicial`).
3. Deshabilita `-` si llegaste al mínimo y `+` si llegaste al máximo. El valor **nunca** debe salirse del rango, ni siquiera con un paso grande (usa `Math.min` y `Math.max`).
4. Agrega un botón "+3 (con bug)" que llame **tres veces** a `setValor(valor + 1)`. Pruébalo: ¿cuánto sube?
5. Agrega un botón "+3 (correcto)" que llame tres veces a `setValor(v => v + 1)`. Explica en un comentario por qué funciona.
6. Muestra tres contadores con props distintas. Cada uno debe ser independiente.

**Comprueba en el navegador**

- [ ] El botón con bug sube **1**, no 3.
- [ ] El botón correcto sube 3.
- [ ] Con `paso={4}` y `maximo={10}`, desde 8 el `+` lleva a 10, no a 12.
- [ ] Cambiar un contador no afecta a los otros.

<details>
<summary>💡 ¿Por qué el bug?</summary>

Durante un mismo click, `valor` es una constante (por ejemplo, 5). Las tres llamadas piden "pon 6", "pon 6", "pon 6". Con la función, React encadena: 5→6, 6→7, 7→8.
</details>

---

## E08 · Estado con objetos

**Objetivo:** actualizar objetos, incluidos los anidados, sin mutarlos.

**Instrucciones**

1. Guarda en estado un `Perfil` (está en `datos.ts`, con `preferencias` anidadas).
2. Crea inputs para `nombre` y `ciudad` que actualicen **solo** ese campo: `setPerfil({ ...perfil, nombre: nuevo })`.
3. Agrega un botón que alterne `preferencias.tema` entre `'claro'` y `'oscuro'`, y un checkbox para `preferencias.notificaciones`. Necesitarás un **spread anidado**.
4. Muestra el objeto completo con `<pre>{JSON.stringify(perfil, null, 2)}</pre>`.
5. **Experimento:** agrega un botón "Mutar (mal)" que haga `perfil.nombre = 'Mutado'; setPerfil(perfil);`. ¿Se actualiza la pantalla? Después escribe en otro input: ¿qué pasa ahora?

**Comprueba en el navegador**

- [ ] Editar `nombre` no borra `ciudad` ni las preferencias.
- [ ] El tema cambia sin perder `notificaciones`.
- [ ] Puedes explicar con tus palabras el resultado del experimento.

<details>
<summary>💡 Pista del experimento</summary>

React compara el objeto anterior y el nuevo con `Object.is`. Si pasas **el mismo objeto** (aunque lo hayas modificado por dentro), React cree que nada cambió y no vuelve a pintar. El cambio "aparece" después porque otro render lo descubre: un bug difícil de rastrear.
</details>

---

## E09 · Lista de tareas

**Objetivo:** las cuatro operaciones con arreglos en el estado: agregar, actualizar, eliminar y filtrar.

**Instrucciones**

1. Estado `tareas: Tarea[]` que empieza con `tareasIniciales` (de `datos.ts`) y estado `texto` para el input.
2. **Agregar:** al presionar el botón (o Enter, si usas un `<form>`), agrega `{ id: crypto.randomUUID(), texto, completada: false }` con spread, no con `push`. No agregues tareas vacías ni solo con espacios (`trim`). Limpia el input después.
3. **Alternar:** al hacer click en el texto de una tarea, cambia `completada` usando `map`. Las completadas usan la clase `.tachado`.
4. **Eliminar:** botón ✕ en cada tarea, usando `filter`.
5. **Limpiar completadas:** un botón que elimine todas las completadas a la vez.
6. La `key` de cada tarea debe ser su `id`, **nunca** el índice.

**Comprueba en el navegador**

- [ ] No se pueden agregar tareas vacías.
- [ ] Enter agrega la tarea (si usaste `<form>` + `onSubmit` + `preventDefault`).
- [ ] Alternar y eliminar afecta solo a la tarea correcta.

**Reto extra:** doble click en una tarea para editarla en línea (necesitarás un estado `idEditando`).

---

## E10 · Estado derivado

**Objetivo:** aprender **qué no guardar** en el estado. Los filtros, contadores y totales se calculan durante el render.

**Instrucciones**

1. Copia tu lista de tareas de E09 (o constrúyela de nuevo, ¡buena práctica!).
2. Agrega un estado `filtro: 'todas' | 'pendientes' | 'completadas'` con tres `.chip` para cambiarlo. El chip activo lleva la clase `activo`.
3. Calcula `tareasVisibles` **en el cuerpo del componente** (no en un estado) según el filtro.
4. Muestra "N pendientes · M completadas · X% avance", calculados también, no guardados.
5. Si la lista filtrada está vacía, muestra un mensaje distinto según el filtro ("¡No tienes pendientes! 🎉", etc.).

**Comprueba en el navegador**

- [ ] Al completar una tarea con el filtro "pendientes", desaparece de la vista al instante.
- [ ] Los contadores siempre coinciden con la lista.
- [ ] Tus únicos `useState` son `tareas`, `texto` (el input) y `filtro`.

<details>
<summary>💡 ¿Por qué no guardar `tareasVisibles` en el estado?</summary>

Porque tendrías dos fuentes de verdad que debes sincronizar a mano: cada vez que agregues, borres o completes, tendrías que actualizar las dos. Tarde o temprano se desincronizan. Si un dato se puede calcular, calcúlalo.
</details>
