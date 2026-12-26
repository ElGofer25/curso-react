# Nivel 07 · Custom hooks

**Qué vas a dominar:** extraer lógica con estado a funciones reutilizables. Así trabajan los proyectos profesionales y así se construirá tu `useGifs` en el curso.

**Repaso previo:** sección 7 de Hooks en `02-first-steps/src/Apuntes/Apuntes.md`.

> Un custom hook es **una función cuyo nombre empieza con `use` y que llama a otros hooks**. No comparte estado entre componentes: cada componente que lo usa obtiene su propia copia.

**Dónde van:** en la carpeta `hooks/` de este nivel, un archivo por hook (`hooks/useContador.ts`). Son `.ts`, no `.tsx`, porque no devuelven JSX.

---

## E20 · Mis primeros hooks

**Objetivo:** extraer y reutilizar lógica de los niveles anteriores.

**Instrucciones**

1. **`useContador(inicial = 0, { minimo, maximo })`**: devuelve `{ valor, incrementar, decrementar, reiniciar }`. Saca la lógica de tu E07.
2. **`useToggle(inicial = false)`**: devuelve una tupla `[valor, alternar]`, como `useState`. Tipa el retorno `as const` o con `[boolean, () => void]`.
3. **`useLocalStorage<T>(clave: string, inicial: T)`**: funciona como `useState`, pero persiste en `localStorage` (usa `JSON.stringify` / `JSON.parse`). Saca la lógica de tu E15. Es **genérico**: debe funcionar con strings, números, objetos y arreglos.
4. En el componente del ejercicio, usa los tres:
   - dos contadores independientes con `useContador`;
   - un panel que se muestra u oculta con `useToggle`;
   - una lista de favoritos (`string[]`) que sobrevive al recargar, con `useLocalStorage`.

**Comprueba en el navegador**

- [ ] Los dos contadores no se afectan entre sí (cada uso del hook es independiente).
- [ ] Los favoritos siguen ahí después de recargar.
- [ ] Al pasar el mouse sobre `useLocalStorage<string[]>(...)` en VS Code, TypeScript sabe que el valor es `string[]`.

<details>
<summary>💡 Firma sugerida de useLocalStorage</summary>

```ts
export function useLocalStorage<T>(clave: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => { /* leer y parsear */ });
  useEffect(() => { /* guardar */ }, [clave, valor]);
  return [valor, setValor] as const;
}
```
</details>

---

## E21 · `useFetch` genérico

**Objetivo:** encapsular toda la lógica de peticiones de E16 en un hook reutilizable.

**Instrucciones**

1. Crea `hooks/useFetch.ts` con la firma `useFetch<T>(url: string | null)`.
2. Debe devolver `{ datos: T | null, cargando: boolean, error: string | null, recargar: () => void }`.
3. Si `url` es `null`, no hace nada (útil para peticiones condicionales).
4. Usa `AbortController` en la limpieza (como en E16).
5. `recargar` vuelve a ejecutar la petición. Pista: un estado contador `intento` que incluyes en las dependencias del efecto.
6. Rehaz el E16 (usuarios → posts) usando **solo** `useFetch`. Tu componente no debería tener ningún `useEffect`.

**Comprueba en el navegador**

- [ ] El componente quedó mucho más corto que en E16.
- [ ] "Reintentar" funciona con una URL mala.
- [ ] Puedes usar el hook dos veces en el mismo componente (usuarios y posts).

**Reto extra:** vuelve a `03-gifs-app` cuando el curso llegue a las peticiones y compara tu `useFetch` con el `useGifs` del curso.
