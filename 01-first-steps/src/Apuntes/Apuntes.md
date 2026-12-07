# Apuntes — 01-first-steps

## Crear el proyecto

```bash
npm create vite        # React → TypeScript + React Compiler → ESLint
cd 01-first-steps      # npm siempre se ejecuta donde está el package.json
npm install
npm run dev
```

> **Problema conocido (nov 2026):** la plantilla trae `typescript ~7.0.x`, pero `typescript-eslint` solo acepta `<6.1.0`, así que `npm install` falla con `ERESOLVE` (conflicto de *peer dependencies*).
> **Solución:** en `package.json` cambia `"typescript"` a `"~6.0.0"` y vuelve a ejecutar `npm install`.
> Evita usar `--legacy-peer-deps`: ignora el conflicto, pero ESLint puede fallar después.

---

## Estructura de archivos

```
01-first-steps/
├── index.html            ← punto de entrada REAL de la app
├── src/                  ← tu código (lo que procesa Vite)
│   ├── main.tsx          ← monta React dentro de index.html (hoy renderiza la lista de ItemCounter)
│   ├── FirstStepsApp.tsx ← primer componente: JSX y Fragment
│   ├── MyAwesomeApp.tsx  ← expresiones en JSX, estilos en línea
│   └── shopping-cart/
│       ├── ItemCounter.tsx         ← props + useState + eventos
│       └── ItemCounter.module.css  ← CSS Modules
│   (la plantilla traía App.tsx, App.css, index.css y assets/, que ya se borraron)
├── public/               ← archivos estáticos que se sirven tal cual
├── package.json          ← dependencias y scripts
├── package-lock.json     ← versiones exactas instaladas
├── vite.config.ts        ← configuración de Vite (plugins)
├── eslint.config.js      ← reglas del linter
├── tsconfig.json         ← "índice" que apunta a los otros dos tsconfig
├── tsconfig.app.json     ← TypeScript para el código del navegador (src/)
├── tsconfig.node.json    ← TypeScript para archivos que corren en Node (vite.config.ts)
├── .gitignore
├── node_modules/         ← dependencias instaladas (no se tocan ni se suben a git)
└── dist/                 ← resultado de `npm run build` (generado)
```

### Flujo de arranque: cómo llega React a la pantalla

```
index.html  ──<script src="/src/main.tsx">──▶  main.tsx  ──render(<App />)──▶  App.tsx
   <div id="root">  ◀─────────── React pinta todo aquí dentro ───────────┘
```

1. El navegador carga **`index.html`**. Contiene un `<div id="root"></div>` vacío y un `<script type="module" src="/src/main.tsx">`.
2. **`main.tsx`** busca ese div y crea ahí la raíz de React:
   ```tsx
   createRoot(document.getElementById('root')!).render(
     <StrictMode>
       <App />
     </StrictMode>,
   )
   ```
   - `createRoot` (de `react-dom/client`) conecta React con el DOM real.
   - El `!` es el *non-null assertion* de TypeScript: le dice al compilador "confía en mí, esto no es `null`". Hace falta porque `getElementById` devuelve `HTMLElement | null`.
   - `<StrictMode>` solo actúa en desarrollo. Ejecuta dos veces algunos renders y efectos para detectar errores (efectos sin limpieza, código impuro). No afecta a producción.
3. **`App.tsx`** es el componente raíz. De él cuelgan todos los demás componentes que crees.

> Idea clave: en Vite, **`index.html` está en la raíz y es el punto de entrada**, no un archivo dentro de `public/` como en Create React App. Vite lo lee y sigue los `import` a partir de él.

---

### `src/` — el código de la app

| Archivo | Rol |
|---|---|
| `main.tsx` | Arranque: monta `<App />` en `#root` e importa `index.css` (estilos globales). Casi nunca se toca. |
| `App.tsx` | Componente raíz. Una función que devuelve JSX y se exporta con `export default`. |
| `App.css` | Estilos que importa `App.tsx`. **Ojo:** importar un `.css` en un componente NO lo encapsula, porque el CSS acaba siendo global igualmente. |
| `index.css` | Estilos globales (variables CSS en `:root`, tipografía, modo claro/oscuro). |
| `assets/` | Imágenes que se **importan** desde el código (`import logo from './assets/react.svg'`). Vite las procesa: les añade un hash al nombre (`react-a1b2c3.svg`) para el caché, y si no las usas no las incluye en el build. |

**¿Por qué `.tsx` y no `.ts`?** `.tsx` es TypeScript **con JSX**. Si un archivo contiene `<etiquetas>`, tiene que ser `.tsx`. La lógica pura (utilidades, tipos) va en `.ts`.

### `public/` vs `src/assets/`

| | `public/` | `src/assets/` |
|---|---|---|
| Cómo se usa | Por URL absoluta: `href="/favicon.svg"` | Con `import` en el código |
| ¿Lo procesa Vite? | No, se copia tal cual a `dist/` | Sí: hash en el nombre, optimización, se descarta si no se usa |
| Cuándo usarlo | Archivos que necesitan un nombre fijo (favicon, `robots.txt`) | Imágenes que usan tus componentes |

---

### Archivos de configuración (raíz)

**`package.json`**: describe el proyecto.
- `dependencies`: lo que necesita la app en producción (`react`, `react-dom`).
- `devDependencies`: herramientas que solo se usan al desarrollar (Vite, TypeScript, ESLint, tipos `@types/*`).
- `scripts`:
  - `npm run dev`: servidor de desarrollo con **HMR** (*Hot Module Replacement*: guardas y el cambio aparece en el navegador sin recargar ni perder el estado).
  - `npm run build`: `tsc -b && vite build`. Primero **comprueba los tipos** (`tsc` no genera archivos, solo verifica) y después Vite empaqueta en `dist/`. Si hay un error de tipos, el build falla.
  - `npm run lint`: ejecuta ESLint.
  - `npm run preview`: sirve `dist/` para probar el build de producción en local.
- `"type": "module"`: los `.js` del proyecto usan ES Modules (`import`/`export`), no CommonJS (`require`).
- Versiones: `^19.3.1` acepta cualquier `19.x.x` (minor y patch); `~6.0.0` solo acepta `6.0.x` (patch).

**`package-lock.json`**: guarda las versiones **exactas** que se instalaron, para que todos tengan el mismo árbol de dependencias. Se sube a git y no se edita a mano.

**`vite.config.ts`**: configuración de Vite.
- `react()`: soporte para JSX y Fast Refresh (el HMR específico de React).
- `babel({ presets: [reactCompilerPreset()] })`: activa el **React Compiler**, que memoriza automáticamente componentes y valores. Por eso en este proyecto casi no hará falta escribir `useMemo`, `useCallback` ni `memo` a mano.

**`eslint.config.js`**: reglas del linter (formato *flat config*).
- `js.configs.recommended` y `tseslint.configs.recommended`: reglas base de JS y TS.
- `reactHooks`: aplica las **reglas de los hooks** (solo en el nivel superior del componente, nunca dentro de `if` ni bucles; dependencias correctas en `useEffect`).
- `reactRefresh`: avisa si un archivo exporta algo que rompe el HMR (por ejemplo, exportar componentes y no-componentes en el mismo archivo).

**Los tres `tsconfig`**: hay código que corre en **dos entornos distintos**.
- `tsconfig.json`: no compila nada (`"files": []`). Solo **referencia** los otros dos.
- `tsconfig.app.json`: para `src/` (navegador). Incluye `"lib": ["DOM"]` para que exista `document`, `"jsx": "react-jsx"` y `"types": ["vite/client"]` para poder importar `.css` y `.png`.
- `tsconfig.node.json`: para `vite.config.ts` (corre en Node). Sin DOM, con tipos de `node`.
- Opciones que vas a notar:
  - `noEmit: true`: TypeScript **solo verifica tipos**. Quien traduce TS a JS es Vite, no `tsc`.
  - `noUnusedLocals` / `noUnusedParameters`: una variable o un import sin usar es un **error** que rompe `npm run build`, no solo un aviso.

**`.gitignore`**: excluye `node_modules/` y `dist/`. Ambos se regeneran (`npm install` / `npm run build`).


---

## Lo visto en `src/`, archivo por archivo

### 1. `FirstStepsApp.tsx`: el primer componente

```tsx
export function FirstStepsApp() {
  return (
    <>
      <h1>Hola Mundo</h1>
      <button>Click me</button>
    </>
  )
}
```

- **Un componente es una función que devuelve JSX.** React la ejecuta y pinta lo que devuelve.
- **El nombre va en PascalCase** (`FirstStepsApp`). Así React distingue `<button>` (etiqueta HTML, en minúscula) de `<FirstStepsApp />` (tu componente). Si lo escribes en minúscula, React lo trata como una etiqueta HTML desconocida.
- **Solo puede haber un elemento raíz.** Para devolver varios elementos sin añadir un `<div>` extra, se usa un **Fragment**: `<>...</>`. El Fragment agrupa los elementos, pero no aparece en el DOM.
- `export function X` es un **export con nombre**, así que se importa con llaves: `import { X } from './X'`. Con `export default` se importa sin llaves.

### 2. `MyAwesomeApp.tsx`: expresiones dentro de JSX

**Función tradicional y función flecha** son equivalentes para crear un componente:
```tsx
export function MyAwesomeApp() { return <h1>Hola</h1> }        // tradicional
export const MyAwesomeApp = () => { return <h1>Hola</h1> }      // flecha
```
> En tu archivo los títulos están cruzados: el comentario `//!Función tradicional` está encima del ejemplo con flecha.

**Las llaves `{}` son el puente entre JSX y JavaScript.** Dentro solo pueden ir **expresiones**, es decir, algo que produce un valor (`count + 1`, `isActive ? 'a' : 'b'`, `lista.map(...)`). No pueden ir **sentencias** (`if`, `for`, `const x = ...`). Por eso se usa el ternario.

**Qué hace React con cada tipo de valor dentro de `{}`:**

| Valor | Qué se ve en pantalla |
|---|---|
| `string`, `number` | El texto o el número |
| `true`, `false`, `null`, `undefined` | **Nada**. Por eso `{isActive}` no muestra nada y hay que usar un ternario. |
| Array (`['a','b']`) | Sus elementos pegados: `ab`. Para separarlos: `.join(', ')` o `.map()` |
| Objeto (`{ zipCode: ... }`) | **Error**: *"Objects are not valid as a React child"*. Para mostrarlo: `JSON.stringify(obj)` |

**Constantes fuera o dentro del componente:**
- **Fuera:** se crean **una sola vez** cuando se carga el archivo. Úsalo para valores fijos (`phrase`, `myStyles`).
- **Dentro:** se vuelven a crear **en cada render**. Úsalo para lo que depende de las props o del estado.

**Estilos en línea con `style`:**
- Recibe un **objeto**, no un string. Las propiedades van en camelCase (`backgroundColor`, no `background-color`). Un número sin unidad se interpreta como `px` (`padding: 10` equivale a `10px`).
- `style={{ ... }}`: las llaves de fuera son las de JSX (abren una expresión) y las de dentro son el objeto.
- Con una constante: **`style={myStyles}`**, con una sola pareja de llaves.
  > Corrección a tu comentario: `style={{ myStyles }}` **está mal**. Crea el objeto `{ myStyles: {...} }`, que no es un estilo válido.
- `CSSProperties` es el **tipo** de TypeScript para ese objeto. Se importa con `import type { CSSProperties } from 'react'` porque solo existe en TypeScript y desaparece al compilar.

**Comentarios dentro de JSX:** solo funciona `{/* comentario */}`.
> ⚠️ En tu archivo hay `<>  //Para llamar el valor...`. Dentro de JSX `//` **no es un comentario**: ese texto se muestra en pantalla. Cámbialo por `{/* ... */}`.
> Fuera del JSX (arriba del archivo, por ejemplo) basta con `//` o `/* */`. Envolverlos en `{}` funciona, pero no hace falta.

### 3. `main.tsx`: renderizar una lista

```tsx
interface ItemsCart { productName: string; quantity: number }

const ItemsInCart: ItemsCart[] = [
  { productName: 'Nintendo Switch 2', quantity: 5 },
  // ...
]

{ItemsInCart.map(({ productName, quantity }) => (
  <ItemCounter key={productName} name={productName} quantity={quantity} />
))}
```

- **Orden de los imports:** React, después librerías de terceros, después tus archivos y al final el CSS.
- **`interface`** describe la forma de cada objeto, y `ItemsCart[]` significa "un array de esos objetos". Si te falta una propiedad o escribes mal un nombre, TypeScript te avisa.
- **`.map()` convierte datos en JSX.** Por cada objeto devuelve un `<ItemCounter />`. Es la forma estándar de pintar listas porque `for` no puede ir dentro de `{}`.
- **Desestructuración en el parámetro:** `({ productName, quantity })` saca esas propiedades del objeto directamente.
- **`key`:**
  - Es obligatorio en listas. React lo usa para saber qué elemento es cuál entre un render y el siguiente.
  - Debe ser **único entre hermanos y estable**. El índice (`index`) es mala opción si la lista se reordena o se borran elementos, porque el **estado** de un elemento acabaría pasando a otro (ver hooks).
  - `key` no llega al componente como prop: `ItemCounter` no puede leerlo.
- **Pasar props:** `name={productName}`. El nombre de la izquierda es el de la prop que espera el hijo y el de la derecha es tu valor.

### 4. `shopping-cart/ItemCounter.tsx`: props, estado y eventos

**Props tipadas con interface y valor por defecto:**
```tsx
interface ItemCounterProps {
  name: string;
  quantity?: number;          // opcional
}
export const ItemCounter = ({ name, quantity = 1 }: ItemCounterProps) => { ... }
```
- Las props son los **parámetros** del componente. Llegan en un solo objeto, que se desestructura.
- `quantity = 1` es un valor por defecto de JavaScript. Se usa si la prop llega como `undefined`.
- Las props son de **solo lectura**: el hijo **nunca** las modifica. Para algo que cambia se usa **estado** (`useState`).

> **Corrección a tu comentario:** `quantity: number | undefined` **no es lo mismo** que `quantity?: number`.
> - `quantity?: number`: la prop **se puede omitir**. `<ItemCounter name="PS Vita" />` es válido.
> - `quantity: number | undefined`: la prop **es obligatoria**, aunque su valor pueda ser `undefined`. Tienes que escribirla siempre: `<ItemCounter name="PS Vita" quantity={undefined} />`.
> Para lo que querías (un valor por defecto si no la pasan), lo correcto es `quantity?: number`.

**Eventos:**
```tsx
<button onClick={handleAdd}>+1</button>                 // ✅ pasas la función
<button onClick={handleAdd()}>+1</button>               // ❌ la EJECUTAS al renderizar
<button onClick={() => setCount(count + 1)}>+1</button> // ✅ flecha si necesitas argumentos
```
- Los eventos van en camelCase (`onClick`, `onChange`).
- Se pasa **la referencia** a la función, y React la llama cuando ocurre el click.
- Por convención, las funciones manejadoras se llaman `handleAlgo`.

**Estilo condicional:** `color: count === 1 ? 'red' : 'black'`. Como el estilo se calcula en cada render, cambia solo cuando cambia `count`.

> ⚠️ **Ahora mismo `npm run build` falla:** `'CSSProperties' is declared but its value is never read`. Al comentar `myStyles`, el import quedó sin usar, y con `noUnusedLocals` eso es un error. Quita `type CSSProperties` del import.

### 5. Tres formas de dar estilos

| Forma | Ejemplo | ¿Encapsulado? |
|---|---|---|
| En línea | `style={{ color: 'red' }}` | Sí, pero no admite `:hover`, media queries, etc. |
| `.css` normal | `import './ItemCounter.css'` + `className="item-row"` | **No.** La clase es global y puede chocar con otra que se llame igual. |
| **CSS Modules** | `import styles from './ItemCounter.module.css'` + `className={styles.itemRow}` | **Sí.** Vite renombra la clase (`_itemRow_a1b2c`) para que sea única. |

- En JSX se escribe **`className`**, no `class`, porque `class` es una palabra reservada de JavaScript.
- Con CSS Modules, el archivo **tiene que** terminar en `.module.css`.
- Una clase con guion (`item-text`) no se puede leer como `styles.item-text`, porque JavaScript lo interpreta como una resta. Hay que escribir `styles['item-text']`. Por eso se recomienda nombrar las clases en camelCase (`itemText`).
- Tienes una clase `.red` que no usas. Podrías sustituir el estilo en línea por: `className={count === 1 ? styles.red : undefined}`.
- **Si una declaración CSS es inválida, el navegador la ignora sin avisar.** Te pasó dos veces: `display: felx` y `width: 150px,` (con coma en lugar de punto y coma).

---

## Hooks

### 0. La idea que explica todo lo demás

Un componente es **una función que React vuelve a ejecutar en cada render**. Cada vez que se ejecuta, todas sus variables nacen de cero:

```tsx
export const ItemCounter = () => {
  let count = 5;                        // ❌ se reinicia a 5 en cada render
  const handleAdd = () => { count++ };  // cambia la variable, pero React no se entera
  return <span>{count}</span>;          // la pantalla sigue mostrando 5
}
```

Una función normal no tiene **memoria** entre ejecuciones ni forma de **avisarle a React** que algo cambió. Los hooks le dan a tu componente esas capacidades:

| Necesito que mi componente... | Hook |
|---|---|
| **recuerde** un valor y **se vuelva a pintar** cuando cambie | `useState` |
| **haga algo fuera de React** (API, timer, `document.title`) después de pintarse | `useEffect` |
| **recuerde** un valor **sin** volver a pintarse, o tome un elemento del DOM | `useRef` |
| **lea** un valor compartido sin pasarlo como prop por cada nivel | `useContext` |
| **reutilice** lógica con estado/efectos en varios componentes | *custom hook* (`useAlgo`) |

> **Si solo recuerdas una cosa:** `useState` = memoria que **sí** repinta. `useRef` = memoria que **no** repinta. `useEffect` = código que corre **después** de pintar, para hablar con el mundo exterior.

---

### 1. Qué es un hook y sus 3 reglas

**Todos los hooks son funciones** cuyo nombre empieza por `use`. Lo especial es que "se enganchan" (*hook*) a la maquinaria interna de React. (El único raro es `use` de React 19: es el único que sí se puede llamar dentro de un `if`.)

**Regla 1 — Siempre en el nivel superior del componente, siempre todos y en el mismo orden.**
Nada de hooks dentro de `if`, bucles, funciones internas o después de un `return` anticipado.

*Por qué:* React no sabe cómo se llaman tus variables. Identifica cada hook **por el orden** en que se llama: "el 1.er `useState` es `count`, el 2.º es `name`". Si un `if` se salta uno, los siguientes se recorren y los valores se cruzan.

```tsx
// ❌ Mal
if (name === '') return null;          // a veces el hook de abajo no se ejecuta
const [count, setCount] = useState(1);

// ✅ Bien: primero TODOS los hooks, después las condiciones
const [count, setCount] = useState(1);
if (name === '') return null;
```

**Regla 2 — Solo dentro de componentes o de custom hooks.** No en funciones normales ni dentro de manejadores de eventos. Ojo: **llamar al setter** (`setCount`) dentro de un handler sí está bien; lo que no se puede es **crear** el hook ahí.

```tsx
const handleAdd = () => {
  const [x, setX] = useState(0);  // ❌ crear un hook en un handler
  setCount(count + 1);            // ✅ usar el setter
};
```

**Regla 3 — Tus propios hooks también empiezan por `use`** (`useCounter`). Así React y ESLint saben que deben vigilar las reglas 1 y 2 dentro de ellos.

> `npm run lint` (con `eslint-plugin-react-hooks`, ya instalado) te avisa si rompes alguna.

---

### 2. `useState`: memoria que repinta

```tsx
const [count, setCount] = useState(quantity);
//     │        │                    └─ valor inicial (solo se usa en el 1.er render)
//     │        └─ setter: guarda un valor nuevo y pide un render
//     └─ valor en ESTE render (es una constante)
```

**Lo que pasa al hacer click en +1:**
```
1. Click → handleAdd() → setCount(6)
2. React guarda 6 y PROGRAMA un render (no es inmediato)
3. React vuelve a ejecutar ItemCounter completo
4. Esta vez useState(...) devuelve 6 (ignora el valor inicial)
5. React compara el JSX nuevo con el viejo y cambia en el DOM solo el <span>
```

**Tipos:** TS lo deduce del valor inicial. Si no puede, se lo dices: `useState<string[]>([])`, `useState<User | null>(null)`.

#### Las 5 trampas de `useState`

**1. El valor inicial se lee una sola vez.** Si el padre cambia `quantity` después, `count` no se entera. La prop solo es la "semilla" (por eso suele llamarse `initialQuantity`).

**2. El estado es una foto del render actual.** `setCount` no cambia `count` en ese momento:
```tsx
const handleAdd = () => {
  setCount(count + 1);
  console.log(count);     // ⚠️ valor VIEJO
  setCount(count + 1);    // count sigue siendo el viejo → sumas 1, no 2
};
```
Si el valor nuevo depende del anterior, usa la **función actualizadora**, que recibe el valor más reciente:
```tsx
setCount(c => c + 1);
setCount(c => c + 1);     // ✅ suma 2
```

**3. Objetos y arrays: nunca mutes, crea uno nuevo.** React detecta cambios comparando la **referencia**. Si modificas el mismo objeto, para React "no pasó nada".
```tsx
items.push(nuevo); setItems(items);                         // ❌ no repinta
setItems([...items, nuevo]);                                 // ✅ agregar
setItems(items.filter(i => i.id !== id));                    // ✅ eliminar
setItems(items.map(i => i.id === id ? { ...i, qty: 2 } : i)); // ✅ modificar uno
setUser({ ...user, name: 'Diego' });                         // ✅ cambiar una propiedad
```

**4. No guardes en estado lo que puedes calcular.**
```tsx
const [count, setCount] = useState(1);
const isMinimum = count === 1;   // ✅ se recalcula solo en cada render
```
Un segundo `useState` para `isMinimum` te obligaría a mantener los dos sincronizados a mano.

**5. Lee el estado, no la prop.** El bug que corregimos: `setCount(quantity + 1)` siempre daba `5 + 1 = 6` porque `quantity` nunca cambia. El valor actual vive en `count`.

> Cada `<ItemCounter />` tiene **su propio** `count`. El estado pertenece a esa instancia en esa posición del árbol; si cambias su `key`, React la trata como nueva y **reinicia** su estado.

---

### 3. `useEffect`: hablar con el mundo exterior

Un render debe ser un **cálculo puro**: recibe props/estado y devuelve JSX, nada más. Lo que **no** es dibujar (pedir datos, poner un timer, cambiar el título de la pestaña, escuchar el scroll) va en un efecto, que React ejecuta **después** de pintar.

#### Anatomía
```tsx
useEffect(() => {
  // 1. EFECTO: lo que quieres hacer
  const id = setInterval(() => console.log('tick'), 1000);

  // 2. LIMPIEZA (opcional): deshacer lo anterior
  return () => clearInterval(id);

}, []); // 3. DEPENDENCIAS: cuándo volver a ejecutarlo
```

#### Las dependencias deciden cuándo corre
| Segundo argumento | Se ejecuta... |
|---|---|
| *(nada)* | después de **cada** render (casi nunca lo quieres) |
| `[]` | una vez, al montar el componente |
| `[count]` | al montar y cada vez que `count` cambie |

**Regla:** pon en el array **toda** variable de props/estado que uses dentro del efecto. El linter te avisa si falta alguna; hazle caso.

#### La limpieza
Se ejecuta **antes de volver a correr el efecto** y **cuando el componente desaparece**. Si el efecto "enciende" algo (timer, listener, suscripción), la limpieza lo "apaga". Sin ella, al desmontar y volver a montar tendrías dos timers, tres listeners...

> En desarrollo, StrictMode hace *montar → limpiar → montar* a propósito, para que notes si te falta la limpieza. Por eso ves los `console.log` del efecto dos veces.

#### Ejemplo aplicado al contador
```tsx
const [count, setCount] = useState(quantity);

useEffect(() => {
  document.title = `${name}: ${count}`;   // tocar algo FUERA de React
}, [name, count]);                        // re-sincroniza cuando cambian
```

#### Cuándo NO usar `useEffect`
- **Para calcular algo a partir de props/estado.** Calcúlalo directo en el cuerpo (trampa 4).
  ```tsx
  // ❌ un render extra y estado duplicado
  const [total, setTotal] = useState(0);
  useEffect(() => setTotal(price * count), [price, count]);
  // ✅
  const total = price * count;
  ```
- **Para responder a un click.** Esa lógica va en el handler (`handleAdd`), no en un efecto que "vigila" el estado.

**Pregunta para decidir:** *¿esto pasa porque el usuario hizo algo?* → handler. *¿Pasa porque el componente está en pantalla y debe estar sincronizado con algo externo?* → efecto.

---

### 4. `useRef`: memoria que NO repinta

```tsx
const renders = useRef(0);
renders.current++;          // persiste entre renders, pero cambiarlo NO repinta
```
Se usa para dos cosas:

**a) Tomar un elemento del DOM:**
```tsx
const inputRef = useRef<HTMLInputElement>(null);
const handleClick = () => inputRef.current?.focus();
return <input ref={inputRef} />;
```

**b) Guardar algo que necesitas recordar pero que no se muestra** (el id de un `setInterval`, el valor anterior de algo).

> Lee o modifica `ref.current` en handlers y efectos, **no durante el render** (el React Compiler lo da por hecho).

---

### 5. `useState` vs `useRef` vs `useEffect` vs variable normal

Las cuatro con el mismo objetivo, contar clicks:

```tsx
let a = 0;                          // variable: se reinicia en cada render
const [b, setB] = useState(0);      // estado: persiste y repinta
const c = useRef(0);                // ref: persiste pero NO repinta
useEffect(() => { /* ... */ }, [b]); // efecto: no guarda nada; REACCIONA después de pintar
```

| | Variable normal | `useState` | `useRef` | `useEffect` |
|---|---|---|---|---|
| ¿Guarda un valor? | Sí, solo en este render | Sí, entre renders | Sí, entre renders | No |
| ¿Cambiarlo repinta? | No | **Sí** | No | — |
| ¿Cómo se cambia? | `a = 1` | `setB(1)` | `c.current = 1` | — |
| ¿Para qué? | Cálculos del render | Lo que se ve en pantalla | Datos "internos", DOM | Sincronizar con el exterior |

**Cómo elegir:**
1. ¿Se puede calcular de props/estado? → **variable** (`const`).
2. ¿Se ve en pantalla y cambia? → **`useState`**.
3. ¿Necesito recordarlo pero no se ve? → **`useRef`**.
4. ¿Tengo que tocar algo fuera de React? → **`useEffect`**.

---

### 6. `useContext`, `useMemo` y `useCallback` (breve)

**`useContext`**: evita pasar una prop por 5 niveles (*prop drilling*). Útil para tema, usuario logueado o carrito.
```tsx
const ThemeContext = createContext('light');          // 1. crearlo
<ThemeContext value="dark"> <App /> </ThemeContext>   // 2. proveerlo arriba
const theme = useContext(ThemeContext);               // 3. leerlo en cualquier hijo
```

**`useMemo` / `useCallback`**: memorizan un cálculo o una función entre renders. En este proyecto el **React Compiler** lo hace solo, así que casi nunca los escribirás.

---

### 7. Custom hooks: construir tus propios hooks

Un custom hook es **una función que empieza por `use` y llama a otros hooks**. Sirve para **sacar lógica del componente** y reutilizarla. No es magia: es mover código a una función.

#### Paso a paso: extraer `useCounter` de `ItemCounter`

**Antes**, la lógica vive dentro del componente:
```tsx
export const ItemCounter = ({ name, quantity = 1 }: ItemCounterProps) => {
  const [count, setCount] = useState(quantity);
  const handleAdd = () => setCount(c => c + 1);
  const handleSubtract = () => setCount(c => (c === 1 ? c : c - 1));
  return ( /* JSX */ );
};
```

**1. Crea el archivo** `src/hooks/useCounter.ts` (`.ts`, no `.tsx`: no tiene JSX).

**2. Mueve el estado y las funciones.** Lo que antes venía por props ahora llega como **parámetro**:
```tsx
import { useState } from 'react';

export const useCounter = (initialValue = 1, min = 1) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => (c <= min ? c : c - 1));
  const reset     = () => setCount(initialValue);

  // 3. Devuelve lo que el componente necesita
  return { count, increment, decrement, reset };
};
```

**4. Úsalo en el componente**, que ahora solo se encarga de pintar:
```tsx
export const ItemCounter = ({ name, quantity = 1 }: ItemCounterProps) => {
  const { count, increment, decrement } = useCounter(quantity);

  return (
    <section className={styles.itemRow}>
      <span style={{ color: count === 1 ? 'red' : 'black' }}>{name}</span>
      <button onClick={increment}>+1</button>
      <span>{count}</span>
      <button onClick={decrement}>-1</button>
    </section>
  );
};
```

#### Lo que tienes que entender de los custom hooks
- **Comparten lógica, no estado.** Si dos componentes llaman a `useCounter()`, cada uno tiene **su propio** `count`. Es como si hubieras copiado el código dentro de cada uno.
- **Siguen las reglas de los hooks**: nivel superior, sin `if`, y su nombre empieza por `use`.
- **¿Qué devolver?** Objeto `{ count, increment }` cuando son varias cosas (puedes tomar solo las que quieras, por nombre). Array `[value, setValue]` cuando son dos, como `useState` (puedes renombrarlas libremente).
- **¿Cuándo crear uno?** Cuando la misma combinación de `useState`/`useEffect` aparece en varios componentes, o cuando un componente tiene tanta lógica que el JSX se pierde.
- **Si tu función no usa ningún hook**, no es un hook: llámala sin `use` (`formatPrice`, `calcTotal`).

#### Otro ejemplo, con `useEffect` dentro
```tsx
export const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize); // limpieza
  }, []);

  return width;
};

// En cualquier componente:
const width = useWindowWidth();
return <p>{width < 600 ? 'Móvil' : 'Escritorio'}</p>;
```
El componente no sabe nada de listeners ni de limpiezas: solo recibe un número que se actualiza solo.

---

### 8. Errores frecuentes (checklist)

| Síntoma | Causa probable |
|---|---|
| La pantalla no se actualiza | Mutaste un objeto/array (`push`, `obj.x = ...`) o usaste una variable normal |
| El `console.log` tras `setX` muestra el valor viejo | Normal: el estado es una foto; el nuevo valor llega en el siguiente render |
| Dos `setCount(count + 1)` suman solo 1 | Usa `setCount(c => c + 1)` |
| El estado no cambia cuando cambia la prop | El valor inicial de `useState` solo se lee en el primer render |
| `console.log` o efectos duplicados en desarrollo | StrictMode; no pasa en producción |
| Bucle infinito de renders | Un efecto hace `setX` y tiene `x` en sus dependencias, o llamaste `setX` directo en el cuerpo del componente |
| "Rendered fewer hooks than expected" | Un hook dentro de un `if` o después de un `return` |

### Tabla rápida: props, estado, ref y variables

| | Props | Estado (`useState`) | Ref (`useRef`) | Variable (`const`/`let`) |
|---|---|---|---|---|
| ¿Quién lo define? | El padre | El componente | El componente | El componente |
| ¿Se puede cambiar? | No (solo lectura) | Sí, con el setter | Sí, con `.current` | Sí, pero React no se entera |
| ¿Repinta al cambiar? | Sí (si el padre las cambia) | **Sí** | No | No |
| ¿Persiste entre renders? | — | **Sí** | **Sí** | No, se reinicia |

---

## Resumen

- **Entrada:** `index.html` → `main.tsx` (`createRoot().render`) → componentes.
- **Componente** = función en PascalCase que devuelve **un** elemento (usa `<>` si necesitas varios).
- **`{}` en JSX** = expresión JS. Booleanos, `null` y `undefined` no se muestran; los objetos se muestran con `JSON.stringify`.
- **Listas:** `.map()` + un `key` único y estable.
- **Props:** se tipan con `interface`, son de solo lectura y el valor por defecto se pone en la desestructuración. `?` hace que la prop sea opcional.
- **Eventos:** `onClick={handler}`, sin `()`.
- **Estilos:** con CSS Modules (`.module.css` + `styles.clase`) la clase queda encapsulada; el `.css` normal es global.
- **Hooks:** son funciones que empiezan por `use`. Se llaman siempre, en el mismo orden y en el nivel superior de un componente o de un custom hook.
- **`useState`:** el valor inicial solo cuenta en el primer render y el estado es una foto de cada render. Usa `setX(prev => ...)` cuando el nuevo valor dependa del anterior. Nunca mutes objetos ni arrays.
- **`useState` vs `useRef` vs `useEffect`:** el estado recuerda y repinta; el ref recuerda sin repintar; el efecto no guarda nada, corre después de pintar para sincronizarse con algo externo (y su limpieza deshace lo que hizo).
- **Custom hooks:** son funciones `useAlgo` que agrupan `useState`/`useEffect` para reutilizarlos. Comparten la lógica, no el estado.
- **Vite** sirve ES Modules en desarrollo y empaqueta con Rolldown para producción. **TypeScript** (`noEmit`) solo verifica tipos, y un import sin usar rompe el build.
- **StrictMode** duplica renders y efectos, solo en desarrollo. El **React Compiler** hace la memorización automáticamente.
