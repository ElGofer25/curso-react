# Nivel 04 · Eventos y formularios

**Qué vas a dominar:** inputs controlados, validación, tipos de eventos en TypeScript y el flujo completo de un formulario. Es la base del buscador de tu `03-gifs-app`.

> **Input controlado:** el valor vive en el estado (`value={estado}`) y cada tecla lo actualiza (`onChange`). React es la única fuente de verdad.

**Tipos de eventos que usarás:**

```ts
import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';

(e: ChangeEvent<HTMLInputElement>) => e.target.value
(e: FormEvent<HTMLFormElement>) => e.preventDefault()
(e: KeyboardEvent<HTMLInputElement>) => e.key === 'Enter'
```

> Tip: si no sabes el tipo de un evento, escribe el handler en línea (`onChange={(e) => ...}`) y pasa el mouse sobre `e` en VS Code.

---

## E11 · Inputs controlados y validación

**Objetivo:** validar en tiempo real sin molestar al usuario antes de tiempo.

**Instrucciones**

1. Tres inputs controlados: `email`, `password` y `confirmacion`.
2. Calcula los errores (estado derivado, Nivel 03):
   - email: debe contener `@` y `.`
   - password: mínimo 8 caracteres y al menos un número (`/\d/.test(...)`)
   - confirmacion: igual a password
3. Muestra el error de un campo **solo después** de que el usuario salió de él (`onBlur`). Guarda los campos "tocados" en un estado `{ email: false, password: false, confirmacion: false }`.
4. Agrega la clase `invalido` al input con error visible.
5. Muestra un contador "N/8 caracteres" debajo del password, en verde cuando cumple el mínimo.
6. Agrega un botón 👁️ que alterne `type="password"` / `type="text"`.
7. El botón "Crear cuenta" está deshabilitado mientras haya cualquier error.

**Comprueba en el navegador**

- [ ] Al cargar la página no hay ningún error visible.
- [ ] El error del email aparece al salir del campo, no mientras escribes la primera letra.
- [ ] Si cambias el password después de confirmarlo, aparece el error de confirmación.
- [ ] El botón se habilita solo con todo válido.

---

## E12 · Formulario de registro

**Objetivo:** manejar muchos campos con **un solo** handler y procesar el envío.

**Instrucciones**

1. Un solo estado `formulario` con: `nombre`, `edad`, `pais` (select), `plan` (radio: `basico` | `pro`) y `aceptaTerminos` (checkbox).
2. Escribe **una sola** función `handleChange` para todos los campos, usando `e.target.name` y una propiedad calculada: `{ ...formulario, [name]: valor }`.
3. Ojo: en el checkbox el valor está en `e.target.checked`, no en `value`. Tipa el evento como `ChangeEvent<HTMLInputElement | HTMLSelectElement>`.
4. En el `onSubmit` del `<form>`: llama a `e.preventDefault()`, guarda los datos enviados en otro estado `enviado` y muéstralos en una `.card` de confirmación.
5. Botón "Limpiar" que regrese el formulario a su valor inicial.
6. `edad` llega como texto desde el input. Conviértela a número al enviar y valida que esté entre 18 y 99.

**Comprueba en el navegador**

- [ ] Todos los campos se actualizan con el mismo `handleChange`.
- [ ] Enviar **no** recarga la página.
- [ ] La card de confirmación muestra la edad como número y el plan elegido.
- [ ] No se puede enviar sin aceptar los términos.

<details>
<summary>💡 Pista para el handler</summary>

```ts
const { name, value, type } = e.target;
const valor = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
```
</details>

---

## E13 · Buscador con historial

**Objetivo:** el patrón exacto que necesitas en `03-gifs-app`: un buscador reutilizable que avisa al padre, y un historial de búsquedas.

**Instrucciones**

1. Crea un componente `BarraDeBusqueda` con props `placeholder?: string` y `onBuscar: (termino: string) => void`. El texto del input es **estado interno** de la barra.
2. Buscar se dispara con el botón **y** con Enter (usa un `<form>`). Después de buscar, limpia el input.
3. En el padre guarda `historial: string[]` con estas reglas:
   - ignora términos vacíos;
   - normaliza a minúsculas y sin espacios extra;
   - si el término ya existía, **muévelo al inicio** (sin duplicar);
   - guarda máximo 6 elementos.
4. Muestra el historial como `.chip`. Al hacer click en uno, se vuelve a buscar ese término.
5. Usa el último término buscado para filtrar `personajes` (de `datos.ts`) por nombre o anime y muestra los resultados.

**Comprueba en el navegador**

- [ ] Buscar "Goku", luego "Naruto" y luego "goku " deja: `goku`, `naruto` (sin duplicados).
- [ ] Al buscar 7 términos distintos, el más antiguo desaparece.
- [ ] El click en un chip actualiza los resultados.

**Reto extra:** botón "Borrar historial" y una ✕ en cada chip para quitarlo individualmente.
