## 69.
* Recomendable tener un .tsx donde vivan los componentes importados para evitar usar 'mucho' el main.tsx
* Se recomienda siempre usar el id y el key en nuestras iteraciones: Por qué?
* El '.mock' nos indica 'data ficticia'

### 📝 Apunte

**`main.tsx` solo arranca la app.** Su trabajo es montar React en el HTML. Los componentes se reúnen en un componente raíz, en este caso `GifsApp.tsx`:

```tsx
// main.tsx
<StrictMode>
  <GifsApp />
</StrictMode>
```

Así, `main.tsx` casi nunca se toca y toda la interfaz se lee desde un solo lugar.

**Por qué usar `key` al iterar.** Cuando una lista cambia, React compara la versión anterior con la nueva. La `key` le dice qué elemento es cuál, para que actualice solo lo necesario y no confunda el estado de un elemento con el de otro.

```tsx
{gifs.map((gif) => (
  <div key={gif.id} className='gif-card'>...</div>
))}
```

- El `id` es un dato del gif; la `key` es lo que React necesita. Usamos el `id` como `key` porque es **único** y **no cambia**.
- Evita usar el índice del arreglo si la lista se puede reordenar, filtrar o borrar: el índice indica la posición, no el elemento.
- La `key` va en el elemento más externo que devuelve el `.map()`.

**Datos mock.** `gifs.mock.ts` contiene datos ficticios con la misma forma que esperamos usar después (`interface Gif`). Permiten construir la interfaz sin depender todavía de una API. El `.mock` es una convención de nombre: no cambia cómo funciona el archivo.

> 🏋️ **Practica:** E02 (Catálogo de productos).

## 70. Pensemos en componentes
* La idea es 'dividir' la app en una serie de componentes. Para ello hay que pensar 'Tiene relación DIRECTA con la app o es genérico'?
* En el folder 'shared' pondremos todo lo que no este relacionado estrechamente con los gifs o con autenticación, productos o clientes.

### 📝 Apunte

Un componente es una pieza de interfaz con una responsabilidad clara. Conviene separar una parte cuando se repite, cuando tiene su propia lógica o cuando puedes darle un nombre claro, como "buscador" o "lista de gifs".

Para decidir **dónde guardarlo**, pregúntate: *¿podría usarlo en otra app sin cambiarlo?*

| Componente | ¿Conoce el tema de la app? | Carpeta |
|---|---|---|
| `CustomHeader` | No, solo recibe un título y una descripción | `shared/components` |
| `SearchBar` | No, solo avisa qué texto se buscó | `shared/components` |
| `GifsList` | Sí, recibe objetos `Gif` | `gifs/components` |
| `PreviousSearches` | Es parte de la búsqueda de gifs | `gifs/components` |

Lo mismo aplica a otros temas: algo propio de autenticación, productos o clientes iría en su carpeta (`auth/`, `products/`...), no en `shared`.

**Las props hacen reutilizable a un componente.** En lugar de escribir el texto fijo dentro, se recibe desde fuera:

```tsx
interface Props {
  title: string;
  description?: string; // el ? la hace opcional
}

export const CustomHeader = ({ title, description }: Props) => (
  <div className='content-center'>
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </div>
);
```

`description && <p>...</p>` muestra el párrafo solo si hay descripción.

> 🏋️ **Practica:** E03 (Componentes contenedores) y E04 (Badge con variantes).

## 72.Manejo de estado -- Busquedas previas
* Uso del useState

[constante, función para actualizar] = Estado inicial --> ts`const [first, setfirst] = useState(second)`
* La constante es lo que nosotros mostramos en pantalla
* La función nos sirve para actualizar la variable
* Cómo podemos mandar una función a un componente? Para ello 

### 📝 Apunte

**`useState` es la memoria de un componente.** Guarda un valor entre renders y, cuando ese valor cambia, React vuelve a pintar el componente.

```tsx
const [previousTerms, setPreviousTerms] = useState(['dragon ball z']);
//     valor actual    pide el cambio              valor inicial
```

- El **valor inicial** solo se usa en el primer render.
- El **valor actual** es de solo lectura: no lo modifiques directamente.
- La **función** no cambia la constante al instante: le pide a React un nuevo render, y ahí la constante ya trae el nuevo valor.
- Por convención, la función se llama `set` + el nombre del estado: `first` → `setFirst`.

Con arreglos, crea uno nuevo en lugar de usar `push`. Si le entregas el mismo arreglo, React entiende que nada cambió:

```tsx
setPreviousTerms([term, ...previousTerms]); // ✅ arreglo nuevo
previousTerms.push(term);                   // ❌ React no se entera
```

**Cómo mandar una función a un componente.** Para ello se pasa **como prop**, igual que un texto o un número. Sirve para que el hijo le avise al padre que algo ocurrió:

```tsx
// Padre (GifsApp): define qué hacer
const handleTermClicked = (term: string) => {
  console.log({ term });
};

<PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked} />
```

```tsx
// Hijo (PreviousSearches): decide cuándo avisar
interface Props {
  searches: string[];
  onLabelClicked: (term: string) => void; // recibe un string y no devuelve nada
}

<li key={term} onClick={() => onLabelClicked(term)}>{term}</li>
```

**Los datos bajan por props y los avisos suben por funciones.**

⚠️ Pasa la función, no la ejecutes. `onClick={onLabelClicked(term)}` la llamaría al pintar, sin esperar el click. Si necesitas enviarle un argumento, envuélvela en una función flecha, como en el ejemplo.

> 🏋️ **Practica:** E05 (Comunicación hijo-padre) y E09 (Lista de tareas).

## 73. Manejo del componente de búsqueda
* El 'handle' es una nomenclatura estandar que usamos para indicar 'el manejo de algo'
* Evento 'onKeyDown'
* Qué es 'técnica' de input controlado?
* Lo recomendable es separar la lógica acorde a sus funciones

### 📝 Apunte

**Input controlado.** Es un input cuyo texto vive en el estado de React. Necesita dos piezas:

```tsx
const [query, setQuery] = useState('');

<input
  value={query}                                      // muestra el estado
  onChange={(event) => setQuery(event.target.value)} // actualiza el estado
/>
```

El ciclo es: escribes → `onChange` guarda el texto → React vuelve a pintar → el input muestra el nuevo `query`. La ventaja es que siempre tienes el texto a la mano para validarlo, limpiarlo o enviarlo. Si pones `value` sin `onChange`, no podrás escribir en el input.

**`onKeyDown`** se dispara al presionar una tecla, y `event.key` dice cuál fue. Aquí permite buscar con Enter:

```tsx
const handleSearch = () => {
  onQuery(query);
};

const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
  if (event.key === 'Enter') handleSearch();
};
```

`KeyboardEvent` se importa de React (`import { type KeyboardEvent } from 'react'`) y `HTMLInputElement` indica que el evento ocurre en un input.

**`handle` y `on`.** Son dos convenciones que se usan juntas:

- `onAlgo`: la **prop** que anuncia un evento (`onQuery`, `onClick`).
- `handleAlgo`: la **función** que responde a ese evento (`handleSearch`).

Por eso se escribe `onQuery={handleSearch}`: "cuando haya una búsqueda, manéjala con esta función".

**Separar la lógica según su función.** Hay dos niveles:

- **Entre funciones:** `handleKeyDown` revisa la tecla y `handleSearch` busca. El botón y el Enter usan la misma `handleSearch`, sin repetir código.
- **Entre componentes:** `SearchBar` guarda `query` porque solo a él le importa lo que se está escribiendo. `GifsApp` recibe el texto final y decide qué hacer con él.

> 🏋️ **Practica:** E11 (Inputs controlados) y E13 (Buscador con historial).

## 74. useEffect - Debounce
* Qué es y para que sirve?
* Cómo se usa?


**Qué es `useEffect` y para qué sirve.** Es un hook que ejecuta código **después** de que React pinta. Sirve para sincronizar el componente con algo externo a React: un temporizador, una API o el título de la pestaña.

**Cómo se usa.** Tiene tres partes:

```tsx
useEffect(() => {
  // 1. Efecto: lo que quieres hacer
  return () => {
    // 2. Limpieza: deshace lo anterior (opcional)
  };
}, [query]); // 3. Dependencias: cuándo repetirlo
```

| Dependencias | Cuándo se ejecuta |
|---|---|
| `[query]` | Al montar y cada vez que cambia `query` |
| `[]` | Solo al montar |
| Sin arreglo | Después de cada render (casi nunca lo quieres) |

La limpieza corre antes de repetir el efecto y cuando el componente desaparece. En desarrollo, `StrictMode` ejecuta el efecto una vez extra al montar para ayudarte a detectar limpiezas faltantes.

**Qué es el debounce.** Es una técnica que espera a que dejes de hacer algo antes de reaccionar. En un buscador evita hacer una búsqueda por cada letra: solo se busca cuando el usuario hace una pausa.

**Cómo se combinan** dentro de `SearchBar`:

```tsx
useEffect(() => {
  if (query.trim() === '') return; // no buscar si está vacío

  const timeoutId = setTimeout(() => {
    onQuery(query);
  }, 700);

  return () => clearTimeout(timeoutId);
}, [query, onQuery]);
```

Si escribes "goku" rápido:

```
g    → inicia un temporizador
go   → cancela el anterior e inicia otro
gok  → cancela el anterior e inicia otro
goku → cancela el anterior e inicia otro
700 ms sin escribir → onQuery('goku')
```

**La limpieza es la que logra el debounce.** Sin `clearTimeout`, los cuatro temporizadores terminarían y habría cuatro búsquedas, solo que con retraso.

- `onQuery` va en las dependencias porque el efecto la usa. Incluye siempre las props y los estados que uses dentro.
- Si conservas la búsqueda con Enter, el mismo texto puede buscarse dos veces: una al presionar Enter y otra al terminar el temporizador.
- No todo necesita un efecto. Si algo ocurre por un click, va en su `handle`; si se puede calcular con el estado que ya tienes, calcúlalo directamente.

> 🏋️ **Practica:** E14 (Reloj y temporizador) y E17 (Búsqueda con debounce).

* Un efecto corresponde a una sola acción, si tenemos varias acciones entonces debemos de tener un hook por cada una.

* El efecto se monta cada que la app se renderiza. 
* En el debounce, como segundo argumento del efecto, debemos de especificar las dependencias, es decir, cuáles son las dependencias que deben de detonar el callback
* Los efectos tienen un return especial.
* El setTimeout() es una función que ya viene en JS, al igual que clearTimeout. No son dependencias, por lo que no cambian nunca.

## 75. Tarea -- Implementar la función handleSearch que debe:
1. Validar que el query no esté vacío
2. Convertir el query a minúsculas y eliminar espacios en blanco
3. Evitar búsquedas duplicadas verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
4. Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.

## 76. Developers -- Giphy
* Es una tecnología usada por empresas grandes para el uso de gifs

