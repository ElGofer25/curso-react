# Testing

## Primeras pruebas automáticas

- Usamos **Vitest**. Las pruebas se ejecutan con `npm run test` (se queda vigilando cambios) o `npm run test:run` (una sola vez).
- Hay dos formas de organizar las pruebas:
  - Una carpeta `tests/` que replica la estructura de `src/`.
  - Poner el archivo de prueba junto al archivo que prueba. Así lo hacemos en este proyecto, en `src/helpers/`.
- El archivo de prueba se llama igual que el archivo a probar, con `.test` antes de la extensión: `math.helper.ts` → `math.helper.test.ts`.
- Cada archivo de prueba debe tener **al menos una** prueba.
- Solo podemos probar lo que está **exportado** (`export function plus...`).

### Funciones básicas (se importan de `vitest`)

| Función | Para qué sirve |
|---|---|
| `describe('Sujeto', () => {...})` | Agrupa pruebas relacionadas y describe el sujeto de prueba |
| `test('should ...', () => {...})` | Define una prueba individual |
| `expect(valor).toBe(esperado)` | Comprueba el resultado. Sustituye los `if` y `throw new Error` manuales |

### Patrón AAA (Arrange, Act, Assert)

```ts
import { describe, expect, test } from 'vitest';
import { plus } from './math.helper';

describe('plus', () => {
  test('should add two positive numbers', () => {
    // 1. Arrange: preparar los datos
    const a = 1;
    const b = 2;

    // 2. Act: ejecutar lo que se prueba
    const result = plus(a, b);

    // 3. Assert: verificar el resultado
    expect(result).toBe(a + b);
  });
});
```

---

## Pruebas sobre componentes de React

### Testing Library

Es una librería para **renderizar componentes en las pruebas** y consultarlos como lo haría un usuario (por texto, rol, etc.).

```bash
npm install --save-dev @testing-library/react @testing-library/dom @types/react @types/react-dom
```

### Configuración

Las pruebas corren en Node, que no tiene navegador. **jsdom** simula el DOM (`document`, `window`) para poder renderizar componentes.

En `vite.config.ts`:

1. Importamos `defineConfig` de `vitest/config` en lugar de `vite`, para que reconozca la propiedad `test`.
2. Agregamos el objeto `test`:

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [ /* ... */ ],
  test: {
    environment: 'jsdom', // simula el navegador
    globals: true,        // describe, test y expect disponibles sin importarlos
  },
});
```

3. La primera vez que corremos las pruebas, Vitest pide instalar `jsdom`. Aceptamos, o lo instalamos con `npm install -D jsdom`.

### Escribir la prueba

- Lo que probamos es el **componente exportado** (`export function MyAwesomeApp() {...}`).
- Creamos el archivo de prueba "paralelo" al componente.
- `render(<Componente />)`: monta el componente en el DOM simulado.
- `screen`: consulta lo que se renderizó (`screen.getByText(...)`). `screen.debug()` imprime el HTML en consola.
- Usamos nombres claros y específicos en `describe` y `test`.

```tsx
import { describe, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MyAwesomeApp } from '../MyAwesomeApp';

describe('MyAwesomeApp testing', () => {
  test('Should render firstName and lastName', () => {
    render(<MyAwesomeApp />);
    screen.debug();
  });
});
```

> **Importante:** si la prueba usa JSX (`<MyAwesomeApp />`), el archivo debe ser **`.tsx`**, no `.ts`.
> En un `.ts`, TypeScript lee `<MyAwesomeApp` como una conversión de tipo (`<Tipo>valor`) y falla con `Unexpected token`. Parece un error de importación, pero no lo es.

---

## Entorno de producción

- `npm run build` primero verifica los tipos (`tsc -b`) y luego Vite genera la carpeta **`dist/`**.
- **¿Qué es `dist/`?** Es la carpeta de *distribución*: la versión final de la app, con HTML, CSS y JS optimizados y minificados. Es lo que se sube al servidor o hosting. No se edita a mano: se vuelve a generar con cada build.
- `npm run preview` sirve `dist/` en local para revisarla antes de subirla

> **DOM** (*Document Object Model*): el árbol de objetos que el navegador construye a partir del HTML. Cada etiqueta es un **nodo** que JavaScript puede leer o cambiar (`document.querySelector('h1').textContent = 'Hola'`).
> React no reescribe el HTML: actualiza el DOM. En las pruebas no hay navegador, por eso **jsdom** crea un DOM simulado dentro de Node.

## 55. Buscar elementos en el componente renderizado:

* método 'innerHTML'
  * Devuelve como **texto** el HTML que hay dentro de un elemento: `h1.innerHTML` → `'My first app'`. Es una propiedad del DOM, no un método de Testing Library.
* método '.toContain'
  * Se usa con `expect` y pasa si el texto (o el arreglo) **incluye** el valor: `expect('My first app').toContain('first')`. A diferencia de `toBe`, no exige que sea idéntico.
* '' '.getByText'
  * Busca en lo renderizado el elemento que muestra ese texto, como lo haría un usuario: `screen.getByText('El gofer 25')`. Si no lo encuentra, o encuentra más de uno, lanza un error y la prueba falla.

`render()` devuelve `container`: el `<div>` donde se montó el componente. Desde ahí, o desde `screen`, buscamos lo que se dibujó.

```tsx
test('Should render firstName and lastName', () => {
  const { container } = render(<MyAwesomeApp />);

  const h1 = container.querySelector('h1');
  expect(h1?.innerHTML).toContain('My first app');

  expect(screen.getByText('El gofer 25')).toBeDefined();
});
```

- Variantes útiles de las consultas:
  - `getAllBy...` devuelve un arreglo (ej. `getAllByRole('button')`).
  - `getByTestId('x')` busca por el atributo `data-testid="x"`.
  - `queryByText` devuelve `null` en vez de lanzar error. Sirve para comprobar que algo **no** está.
- Conviene usar `screen.getBy...`: `innerHTML` amarra la prueba a la estructura exacta del HTML.

## 56. Snapshots
* Qué es? Una fotografía del componente renderizado, nos sirve para comprobar que la foto es exactamente igual que el componente
* A la larga, el método se vuelve muy rigido. Si el componente recibe muchas modificaciones, el snapshot no es buena idea.

```tsx
const { container } = render(<FirstStepsApp />);
expect(container).toMatchSnapshot();
```

- **Primera ejecución:** crea la "foto" en `__snapshots__/<archivo>.test.tsx.snap`.
- **Siguientes ejecuciones:** compara contra esa foto. Si algo cambió, la prueba falla y muestra la diferencia.
- **¿El cambio fue a propósito?** Actualiza la foto con `u` en modo watch, o con `npx vitest run -u`. El `.snap` se sube a git junto con la prueba.
- La foto guarda lo que **realmente** se renderizó. En `FirstStepsApp` aparecen los `<div data-testid="ItemCounter" />` del mock, no los `ItemCounter` reales.
- Si borras o renombras una prueba, su foto queda **obsoleta**. Vitest lo avisa y `-u` la limpia.

## 57. Pruebas en ItemCounter & 58. Disparar eventos

```tsx
render(<ItemCounter name="Control de Nintendo" quantity={5} />);
const [buttonAdd, buttonSubtract] = screen.getAllByRole('button'); // en el orden en que aparecen

fireEvent.click(buttonSubtract);              // ejecuta handleSubtract
expect(screen.getByText('4')).toBeDefined();  // el contador bajó
```

- **Receta:** renderizar con props → encontrar el elemento → `fireEvent.<evento>` → verificar el resultado en pantalla.
- El evento corresponde a la prop del componente: `onClick` → `fireEvent.click`, `onChange` → `fireEvent.change`.
- Con la desestructuración `const [, buttonSubtract]` te saltas el primer elemento del arreglo.
- Prueba también los **casos límite**: con `quantity={1}`, el `-1` no baja de 1 por el `if (count === 1) return`.
- `.not` niega cualquier *matcher*: `expect(x).not.toBeNull()`.

## 59. Comprobar estilos

```tsx
render(<ItemCounter name="Test item" quantity={1} />);
expect(screen.getByText('Test item').style.color).toBe('red'); // con quantity={2} → 'black'
```

- `element.style` lee solo los estilos **en línea** (`style={{ color: ... }}`). jsdom no aplica los archivos CSS, así que las clases de CSS Modules no se pueden comprobar así.
- Prueba **cada rama** de la condición (`count === 1 ? 'red' : 'black'`): una prueba por color.
- jsdom normaliza los colores: un hex como `#f0a3a3` se lee como `rgb(240, 163, 163)`, como se ve en el snapshot de `MyAwesomeApp`.

## 61. Componentes ficticios - Mock components

**Mock:** una versión falsa de un componente, función o módulo que **reemplaza al real** durante la prueba.

```tsx
vi.mock('../shopping-cart/ItemCounter', () => ({
  ItemCounter: () => <div data-testid="ItemCounter" />,
}));

render(<FirstStepsApp />);
expect(screen.getAllByTestId('ItemCounter').length).toBe(3);
```

- La ruta es **relativa al archivo de prueba** y debe ser la misma que importa el componente probado.
- Vitest "sube" `vi.mock` al inicio del archivo (*hoisting*), así que el reemplazo se aplica antes de los `import`.
- **Cuándo sí:** para probar al padre sin depender de sus hijos (aislar), o cuando el hijo hace peticiones HTTP, usa timers, librerías externas o es pesado.
- **Cuándo no:**
  - Para el componente que estás probando.
  - Cuando lo que quieres verificar es cómo funcionan las piezas juntas.
  - En exceso: si todo es falso, la prueba ya no comprueba nada real. Además, un mock no se entera si el componente real cambia.

## 62. Esperar argumentos específicos
* En el mock, es posible desestructurar las props

```tsx
const mockItemCounter = vi.fn((_props: unknown) => <div data-testid="ItemCounter" />);
vi.mock('../shopping-cart/ItemCounter', () => ({
  ItemCounter: (props: unknown) => mockItemCounter(props), // el mock le pasa las props al espía
}));

expect(mockItemCounter).toHaveBeenCalledTimes(3);
expect(mockItemCounter).toHaveBeenCalledWith({ name: 'Pro Controller', quantity: 2 });
```

- `vi.fn()` crea una función **espía**: guarda cuántas veces se llamó y con qué argumentos.
- *Matchers* para espías: `toHaveBeenCalled()`, `toHaveBeenCalledTimes(n)` y `toHaveBeenCalledWith(args)`.
- Para simular lo que devuelve: `mockReturnValue(x)`, o `mockResolvedValue(data)` para promesas como una petición HTTP.
- El `_` en `_props` indica que el parámetro no se usa a propósito, y así TypeScript/ESLint no se quejan.

| Hook | Se ejecuta… |
|---|---|
| `beforeEach` | antes de **cada** prueba |
| `afterEach` | después de **cada** prueba |
| `beforeAll` | una vez, antes de todas las pruebas del `describe` |
| `afterAll` | una vez, al terminar todas |

- `afterEach(() => vi.clearAllMocks())` borra el registro de llamadas entre pruebas.
- Sin esa limpieza, las llamadas se acumulan: cada `render(<FirstStepsApp />)` suma 3, y `toHaveBeenCalledTimes(3)` vería 9.
- `clearAllMocks` solo borra el historial; `resetAllMocks` además quita los retornos simulados.

## 63. Indice de cobertura

**¿Qué es?** El porcentaje de tu código que se **ejecutó** al correr las pruebas. Si `ItemCounter` tiene 10 líneas y las pruebas pasaron por 8, su cobertura de líneas es del 80 %. Sirve para encontrar las partes que ninguna prueba toca.

- `npm run coverage` ejecuta `vitest run --coverage`: corre las pruebas una vez y usa el paquete `@vitest/coverage-v8`, que Vitest pide instalar la primera vez.
- Muestra una tabla en la terminal y genera la carpeta `coverage/`. Abre `coverage/index.html` en el navegador.
- Las columnas de la tabla:
  - `% Stmts`: instrucciones ejecutadas.
  - `% Branch`: caminos de cada `if` o ternario. Por ejemplo, ¿se probó el `'red'` **y** el `'black'`?
  - `% Funcs`: funciones llamadas.
  - `% Lines`: líneas ejecutadas.
- En el HTML, las líneas en **rojo** nunca se ejecutaron y las marcas en **amarillo** son ramas sin probar.
- `coverage/` está en `.gitignore`: se vuelve a generar en cada ejecución.
- **100 % no significa "sin bugs":** mide qué código **se ejecutó**, no si las pruebas verifican bien el resultado.
