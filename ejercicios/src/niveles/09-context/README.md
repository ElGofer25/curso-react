# Nivel 09 · Context

**Qué vas a dominar:** compartir datos con **muchos** componentes en distintos niveles del árbol sin pasarlos prop por prop (*prop drilling*).

```tsx
// 1. Crear
const TemaContext = createContext<TemaContextValor | null>(null);

// 2. Proveer (arriba en el árbol)
<TemaContext.Provider value={{ tema, alternarTema }}>{children}</TemaContext.Provider>
// En React 19 también puedes escribir: <TemaContext value={...}>

// 3. Consumir (en cualquier descendiente)
const { tema } = useContext(TemaContext);
```

> Context **no** sustituye a las props. Úsalo para datos "globales" de una sección: tema, sesión, idioma, carrito. Para pasar algo un nivel abajo, las props siguen siendo lo mejor.

**Organización profesional** (dentro de este nivel):

```
09-context/
  tema/
    TemaContext.ts        ← createContext + tipos
    TemaProvider.tsx      ← componente con el estado
    useTema.ts            ← hook que consume y valida
```

> ¿Por qué separar? La regla `react-refresh/only-export-components` de ESLint pide que un archivo `.tsx` exporte **solo componentes**. Si exportas un hook junto a un componente, Vite no puede recargarlo en caliente.

---

## E24 · Tema claro / oscuro

**Objetivo:** el ejemplo clásico de Context, hecho bien.

**Instrucciones**

1. **Primero con prop drilling:** crea el árbol `Pagina → Encabezado → Menu → BotonDeTema`, más `Pagina → Contenido → Tarjeta`. Guarda el tema en `Pagina` y pásalo por props hasta `BotonDeTema` y `Tarjeta`. Observa cuántos componentes reciben props que **no usan**.
2. **Luego refactoriza con Context** usando la estructura de carpetas de arriba.
3. `useTema()` debe lanzar un error claro si se usa fuera del provider:
   `throw new Error('useTema debe usarse dentro de <TemaProvider>')`.
4. El tema persiste al recargar: usa tu `useLocalStorage` del Nivel 07 dentro del provider.
5. Aplica el tema a la sección completa (fondo y color de texto con `style`).

**Comprueba en el navegador**

- [ ] Después del refactor, `Encabezado`, `Menu` y `Contenido` ya no reciben props de tema.
- [ ] El tema sobrevive al recargar.
- [ ] Si usas `<BotonDeTema />` fuera del provider, ves tu mensaje de error en el recuadro rojo.

---

## E25 · Sesión de usuario

**Objetivo:** combinar Context con `useReducer` y operaciones asíncronas, como en una app real con login.

**Instrucciones**

1. `SesionContext` con estado `{ usuario: Usuario | null; estado: 'anonimo' | 'cargando' | 'autenticado'; error: string | null }`, manejado con un reducer (Nivel 08).
2. El provider expone `iniciarSesion(usuario, password)` y `cerrarSesion()`.
3. `iniciarSesion` usa `simularLogin` de `datos.ts`: tarda 800 ms, solo acepta `admin` / `1234` y en otro caso rechaza con un error.
4. Componentes:
   - `BarraSuperior`: muestra "Hola, NOMBRE" + botón Salir, o "No has iniciado sesión";
   - `FormularioLogin`: deshabilita el botón y muestra "Entrando..." mientras `estado === 'cargando'`, y muestra el error si falla;
   - `ZonaPrivada`: recibe `children` y solo los muestra si hay sesión. Si no, muestra "🔒 Inicia sesión para ver esto".
5. Los tres componentes están en ramas distintas del árbol y **ninguno** recibe props de sesión.

**Comprueba en el navegador**

- [ ] Credenciales incorrectas muestran el error y no cambian la barra.
- [ ] Durante los 800 ms el botón está deshabilitado.
- [ ] Al entrar, la barra y la zona privada se actualizan a la vez.
- [ ] Salir oculta la zona privada.
