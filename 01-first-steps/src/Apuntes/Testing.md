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

* ¿Qué es un DOM?

## 55. Buscar elementos en el componente renderizado:

//AGENTE: Para los siguientes métodos explica que hacen.
* método 'innerHTML'
* método '.toContain'
* '' '.getByText'

## 56. Snapshots
* Podemos asegurar como luce el renderizado de un componente, de que nadie lo cambie manualmente o si cambia entonces ser informados de ese cambio
* Qué es? Una fotografía del componente renderizado, nos sirve para comprobar que la foto es exactamente igual que el componente
* A la larga, el método se vuelve muy rigido. Si el componente recibe muchas modificaciones, el snapshot no es buena idea.


## 57. Pruebas en ItemCounter & 58. Disparar eventos
* Para eventos, lo unico que haremos será probar el botón y verificar que pase lo que esperamos.
* Para disparar eventos usamos fireEvent, este fireEvent va a 'detonar' el handle.

## 59. Comprobar estilos
* Lo que evaluamos es el producto cuando el count es 1, el cambio de color según la cantidad
* con el método .style.color comparamos contra el color, considerando la cantidad

## 61. Componentes ficticios - Mock components
* Qué es un mock?
* Cuando podemos usarlo y cuando no

## 62. Esperar argumentos específicos
* En el mock, es posible desestructurar las props
* fn() es un mecanismo muy usado, se trata de una función que nos indica con que argumentos fue llamada, podemos simular retornos y es muy util al hacer peticiones http.
* Métodos: before each, after each and after all

## 63. Indice de cobertura
* Podemos ver que tanto de nuestro código/proyecto ha sido 'probado' con el comando npm run coverage, lo que nos genera un folder, en él, hay que abrir el html para ver que tanto se ha probado de cada cosa