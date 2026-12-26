## 69. Estructura inicial, estilos y fuente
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

* Un efecto corresponde a una sola acción, si tenemos varias acciones entonces debemos de tener un hook por cada una.

* El efecto se monta cada que la app se renderiza. 
* En el debounce, como segundo argumento del efecto, debemos de especificar las dependencias, es decir, cuáles son las dependencias que deben de detonar el callback
* Los efectos tienen un return especial.
* El setTimeout() es una función que ya viene en JS, al igual que clearTimeout. No son dependencias, por lo que no cambian nunca.

### 📝 Apunte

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

Las dependencias son los valores que, al cambiar, vuelven a ejecutar el efecto. Por eso el efecto **no** corre siempre que la app se renderiza: el componente se monta una vez, se renderiza muchas, y el arreglo decide en cuáles de esos renders se repite el efecto.

**El `return` especial.** Lo que devuelve un efecto no es un dato, sino una función de limpieza que React guarda y ejecuta por ti. Corre antes de repetir el efecto y cuando el componente desaparece. En desarrollo, `StrictMode` ejecuta el efecto una vez extra al montar para ayudarte a detectar limpiezas faltantes.

**Qué es el debounce.** Es una técnica que espera a que dejes de hacer algo antes de reaccionar. En un buscador evita hacer una búsqueda por cada letra: solo se busca cuando el usuario hace una pausa.

**Cómo se combinan** dentro de `SearchBar`:

```tsx
useEffect(() => {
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

- `query` y `onQuery` van en las dependencias porque el efecto las usa. Incluye siempre las props y los estados que uses dentro.
- `setTimeout` y `clearTimeout` no van: son funciones globales del navegador, no nacen en el componente ni cambian entre renders.
- Con Enter, `onQuery` puede llamarse dos veces con el mismo texto: al presionar la tecla y al terminar el temporizador. La validación de duplicados de la clase 75 ignora la segunda.
- **Un efecto, una tarea.** Si además quisieras cambiar el título de la pestaña, usa otro `useEffect`. Así cada uno tiene sus propias dependencias y su propia limpieza.
- No todo necesita un efecto. Si algo ocurre por un click, va en su `handle`; si se puede calcular con el estado que ya tienes, calcúlalo directamente.

> 🏋️ **Practica:** E14 (Reloj y temporizador) y E17 (Búsqueda con debounce).

## 75. Tarea -- Implementar la función handleSearch que debe:
1. Validar que el query no esté vacío
2. Convertir el query a minúsculas y eliminar espacios en blanco
3. Evitar búsquedas duplicadas verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
4. Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.

### 📝 Apunte

`handleSearch` vive en `GifsApp` porque ahí está `previousTerms`. `SearchBar` solo le entrega el texto. Cada paso de la tarea es una línea:

```tsx
const handleSearch = (query: string = '') => {
  query = query.trim().toLocaleLowerCase();     // limpiar

  if (query.length === 0) return;               // validar que no esté vacío
  if (previousTerms.includes(query)) return;    // evitar duplicados

  setPreviousTerms([query, ...previousTerms].slice(0, 8)); // agregar y limitar
};
```

**El orden importa: primero se limpia y después se valida.** Así, `"   "` se convierte en `""` y se descarta, y `" Goku "` se convierte en `"goku"` y se reconoce como repetido.

**Los `return` tempranos** terminan la función en cuanto algo no cumple. Evitan anidar varios `if` y dejan la acción principal al final.

**Cómo se limita a 8.** `[query, ...previousTerms]` crea un arreglo nuevo con el término más reciente al inicio, y `.slice(0, 8)` toma como máximo los primeros 8. Si ya había 8, el más antiguo queda fuera.

⚠️ `slice` y `splice` se parecen, pero no hacen lo mismo:

| Método | Qué devuelve | ¿Modifica el arreglo? |
|---|---|---|
| `slice(0, 8)` | Una copia de los elementos 0 al 7 | No |
| `splice(0, 8)` | Los 8 elementos que quitó | Sí |

En `slice` el segundo número es la posición donde se detiene, sin incluirla; en `splice` es la cantidad de elementos. En ambos, empezando en 0, para obtener 8 elementos se escribe `8`, no `7`. Con el estado de React conviene `slice`, porque nunca modifica el original.

> 🏋️ **Practica:** E13 (Buscador con historial).

## 76. Developers -- Giphy
* Comenzaremos con la 'busqueda funciona'; básicamente traer el contenido que queremos.
* Giphy: Es una tecnología usada por empresas grandes para el uso de gifs

### 📝 Apunte

**Qué es Giphy.** Es una plataforma con un catálogo enorme de gifs. Otras aplicaciones lo integran por medio de su **API**: una dirección a la que tu código le pide datos y que responde con datos, no con una página web. En *Giphy Developers* se crea una app para obtener una **API key**, la clave que identifica quién hace las peticiones.

**Primero, que la búsqueda funcione.** El objetivo es traer los gifs reales de un término y comprobar que llegan bien. Después se reemplaza `mockGifs` y se mejora lo demás. Ir por partes ayuda a saber dónde está un error: en la petición o en la interfaz.

La búsqueda se hace a esta dirección:

```
https://api.giphy.com/v1/gifs/search?api_key=TU_API_KEY&q=goku&limit=10
```

Lo que va después de `?` son los parámetros, separados por `&`: `api_key` es tu clave, `q` es lo que buscas y `limit` es cuántos resultados quieres.

**De la respuesta a TypeScript.** Giphy responde con un JSON. A partir de él se creó `giphy.response.ts`, que describe su forma:

```ts
export interface GiphyResponse {
  data: GiphyGifs[];      // los gifs
  meta: Meta;             // estado de la respuesta
  pagination: Pagination; // total y posición de los resultados
}
```

⚠️ No escribas tu API key directamente en el código ni la subas a GitHub. En la clase 78 se guarda en una variable de entorno.

## 77. Obtener gifs mediante peticiones http
* Qué es una petición http? Qué significa http?
* Las interfaces no hacen transformación de data, solo le dicen a TS como luce la data.
* Cómo hacemos las peticiones?
* La función es async-asincrona porque 'tenemos que ir al mundo exterior' y traer la información
* Qué hace el fetch?
* Instalar axios: npm i axios
--> Para que sirve?
--> Cuándo usarlo?

### 📝 Apunte

**Qué es una petición HTTP.** HTTP significa *HyperText Transfer Protocol* (protocolo de transferencia de hipertexto): las reglas con las que se comunican un cliente, como el navegador, y un servidor. Una petición es un mensaje que pide algo, y el servidor contesta con una respuesta. Sus partes principales son:

- **Método:** qué quieres hacer. `GET` pide datos y `POST` los envía. Para buscar gifs se usa `GET`.
- **URL:** a quién se lo pides, con sus parámetros.
- **Código de estado:** cómo salió. `200` es correcto, `404` no encontrado, `401` sin autorización y `500` error del servidor.
- **Cuerpo:** los datos, normalmente en JSON.

**Por qué la función es `async`.** La respuesta viene de internet y tarda. Mientras llega, JavaScript sigue trabajando y la página no se congela. `await` pausa **solo esa función** hasta tener la respuesta, y únicamente se puede usar dentro de una función `async` o en el nivel superior de un módulo.

Una función `async` siempre devuelve una **promesa**: un valor que llegará después. Por eso, quien la llama también debe usar `await` o `.then()`.

**Qué hace `fetch`.** Es la función que ya trae el navegador para hacer peticiones. Necesita dos esperas: una para la respuesta y otra para leer su JSON.

```ts
const response = await fetch(url);
if (!response.ok) throw new Error(`Error ${response.status}`);
const data: GiphyResponse = await response.json();
```

⚠️ `fetch` no falla con un `404` o un `500`, solo cuando no logra completar la petición, por ejemplo sin conexión. Por eso se revisa `response.ok`.

**Para qué sirve axios.** Es una librería que hace lo mismo que `fetch` con menos pasos. Se instala con `npm i axios`. Esta es la petición básica; en la clase 78 se simplifica con una instancia:

```ts
// gifs/actions/get-gifs-by-query.action.ts
import axios from 'axios';
import type { GiphyResponse } from '../interfaces/giphy.response';

export const getGifsByQuery = async (query: string) => {
  const response = await axios.get<GiphyResponse>('https://api.giphy.com/v1/gifs/search', {
    params: {
      api_key: import.meta.env.VITE_GIPHY_API_KEY,
      q: query,
      limit: 10,
    },
  });

  return response.data.data; // data de axios → data de Giphy
};
```

El doble `data` no es un error: el primero es donde axios guarda el cuerpo de la respuesta y el segundo es la propiedad de Giphy que contiene los gifs.

| | `fetch` | axios |
|---|---|---|
| Instalación | Ya viene incluido | `npm i axios` |
| Leer el JSON | `await response.json()` | Automático, en `response.data` |
| Errores 404 o 500 | Los revisas con `response.ok` | Lanza un error |
| Parámetros de la URL | Los armas tú | Objeto `params` |

**Cuándo usarlo.** `fetch` basta para pocas peticiones sencillas. Axios conviene cuando hay muchas o comparten configuración, como la URL base o la API key. Ninguno es obligatorio.

**Las interfaces no transforman los datos.** Solo le dicen a TypeScript qué forma esperas, y desaparecen al ejecutar la app. `axios.get<GiphyResponse>` no comprueba ni convierte nada: si la interfaz está mal, TypeScript te creerá igual.

En este proyecto, `GifsList` espera un `Gif` con `width: number`, pero Giphy envía las medidas como texto (`"480"`). Por eso la acción convierte cada resultado antes de devolverlo:

```ts
return response.data.data.map((gif) => ({
  id: gif.id,
  title: gif.title,
  url: gif.images.original.url,
  width: Number(gif.images.original.width),
  height: Number(gif.images.original.height),
}));
```

Así, los componentes trabajan con tu propio `Gif` y no dependen de cómo responde Giphy.

**Mostrar el resultado.** En `GifsApp`, los gifs se guardan en un estado para que React los pinte:

```tsx
const [gifs, setGifs] = useState<Gif[]>([]);

// al final de handleSearch, que ahora es async
const newGifs = await getGifsByQuery(query);
setGifs(newGifs);
```

⚠️ Hay que guardar lo que **devuelve** la función. Si solo escribes `await getGifsByQuery(query)` y luego `setGifs(gifs)`, usas el estado anterior (`[]`) y no se pinta nada.

> 🏋️ **Practica:** E16 (Peticiones HTTP).

## 78. Variables de entorno
* Lo recomendable es agregar, como comentario, el url de donde podemos extraer el api key
* El .env.template no contiene datos, se trata de una guía que nos ayuda a recordar los valores que nuestro proyecto requiere

### 📝 Apunte

**Qué es una variable de entorno.** Es un valor que vive fuera del código, en un archivo `.env`. Sirve para lo que no debe escribirse en el código o cambia según dónde corre la app, como una API key o la URL de un servidor.

```bash
# .env
# https://developers.giphy.com/explorer/
VITE_GIPHY_API_KEY=tu_api_key
```

El comentario con la URL le recuerda a cualquiera, incluido tú en unos meses, de dónde se saca la clave.

En el código se lee con `import.meta.env`:

```ts
import.meta.env.VITE_GIPHY_API_KEY
```

- El nombre debe empezar con `VITE_`. Sin ese prefijo, Vite no la entrega a tu código y obtienes `undefined`.
- El valor siempre llega como texto, aunque escribas un número.
- Si no reconoce un cambio en el `.env`, reinicia `npm run dev`.

**`.env` y `.env.template`:**

| Archivo | Qué contiene | ¿Se sube a git? |
|---|---|---|
| `.env` | Los valores reales | No, va en `.gitignore` |
| `.env.template` | Los mismos nombres, sin valores | Sí |

Quien descargue el proyecto no recibe tu `.env`. Copia la plantilla y la llena con su propia clave:

```bash
cp .env.template .env
```

Si agregas una variable al `.env`, agrega también su nombre a la plantilla.

⚠️ El `.env` evita publicar la clave en el repositorio, pero **no la oculta**: Vite la incluye en el código que recibe el navegador, donde cualquiera puede verla. Una clave realmente secreta, como la de una base de datos, debe quedarse en un servidor.

**Dónde se usa en el proyecto.** `giphy.api.ts` crea una **instancia** de axios, es decir, un axios ya configurado:

```ts
export const giphyApi = axios.create({
  baseURL: 'https://api.giphy.com/v1/gifs',
  params: {
    lang: 'es',
    api_key: import.meta.env.VITE_GIPHY_API_KEY,
  },
});
```

La acción solo agrega lo propio de cada búsqueda, y axios une ambas partes:

```ts
const response = await giphyApi<GiphyResponse>('/search', {
  params: { q: query, limit: 10 },
});
```

Si mañana cambia la clave o la URL, se modifica en un solo lugar.
