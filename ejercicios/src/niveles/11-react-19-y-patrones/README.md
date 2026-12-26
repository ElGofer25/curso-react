# Nivel 11 · React 19 y patrones avanzados

**Qué vas a dominar:** las APIs nuevas de React 19 para formularios y actualizaciones optimistas, además de tres patrones de nivel senior: *Error Boundaries*, *Portals* y *Compound Components*.

---

## E28 · Acciones de formulario (React 19)

**Objetivo:** usar el nuevo modelo de formularios: `action`, `useActionState`, `useFormStatus` y `useOptimistic`.

**Instrucciones**

1. **`useActionState`:** un formulario "Dejar comentario" con `<form action={accionDelFormulario}>`. La acción recibe `(estadoAnterior, formData)`, lee `formData.get('comentario')`, valida (mínimo 3 caracteres) y llama a `simularGuardado` de `datos.ts`. Devuelve `{ error }` o `{ exito: true }`.
2. Muestra el error o un mensaje de éxito según el estado devuelto. **No** necesitas `useState` para el input: el formulario se maneja solo.
3. **`useFormStatus`:** crea un componente `BotonEnviar` (debe ser **hijo** del `<form>`) que muestre "Enviando..." y se deshabilite mientras `pending` es `true`. Se importa de `react-dom`.
4. **`useOptimistic`:** una lista de comentarios con botón ❤️ por comentario. Al dar like, el contador sube **al instante** (optimista) y después se confirma con `simularGuardado`. Si falla (falla 1 de cada 3 veces), el contador vuelve a su valor real solo.

**Comprueba en el navegador**

- [ ] Un comentario corto muestra el error sin hacer la "petición".
- [ ] Mientras se guarda, el botón dice "Enviando...".
- [ ] El like sube al instante y, si la simulación falla, regresa.

> Compara con tu E12: ¿cuánto código ahorraste?

---

## E29 · Error Boundaries y Portals

**Objetivo:** construir dos piezas de infraestructura que toda app grande necesita.

**Instrucciones**

1. **Error Boundary:** crea una clase `LimiteDeError` con `getDerivedStateFromError` y `componentDidCatch`, y una prop `fallback: ReactNode`. Es el único caso en que todavía se escriben componentes de clase. *(Intenta hacerlo sin mirar `src/laboratorio/LimiteDeErrores.tsx`.)*
2. Crea un componente `ComponenteInestable` con un botón "Romper" que active un estado; si ese estado es `true`, el componente lanza `throw new Error('💥')` **durante el render**.
3. Envuelve dos `ComponenteInestable` cada uno en su propio límite: romper uno **no** debe afectar al otro.
4. **Experimento:** lanza el error dentro de un `onClick` en lugar del render. ¿Lo atrapa el boundary? (No: los boundaries solo atrapan errores de render y de ciclo de vida.)
5. **Portal:** crea un componente `Modal` que se pinte con `createPortal(contenido, document.body)` (de `react-dom`). Debe tener:
   - fondo oscuro semitransparente que cubra toda la pantalla (`position: fixed; inset: 0`);
   - cierre con la tecla Escape (listener en un efecto, ¡con limpieza!), con click en el fondo y con un botón ✕;
   - que el click **dentro** del contenido no lo cierre (`e.stopPropagation()`).
6. Abre el modal desde un botón que esté dentro de un contenedor con `overflow: hidden`. Inspecciona en DevTools → Elements dónde quedó el HTML del modal.

**Comprueba en el navegador**

- [ ] Romper un componente muestra su fallback y el otro sigue funcionando.
- [ ] El modal aparece encima de todo, aunque el botón esté dentro de un contenedor con `overflow: hidden`.
- [ ] En Elements, el modal es hijo directo de `<body>`.

---

## E30 · Componentes compuestos

**Objetivo:** el patrón que usan librerías como Radix o Headless UI: componentes que trabajan juntos y comparten estado implícitamente.

**Instrucciones**

1. Construye un sistema de pestañas que se use así:
   ```tsx
   <Tabs valorInicial="perfil">
     <Tabs.Lista>
       <Tabs.Pestania valor="perfil">Perfil</Tabs.Pestania>
       <Tabs.Pestania valor="ajustes">Ajustes</Tabs.Pestania>
     </Tabs.Lista>
     <Tabs.Panel valor="perfil">Contenido de perfil</Tabs.Panel>
     <Tabs.Panel valor="ajustes">Contenido de ajustes</Tabs.Panel>
   </Tabs>
   ```
2. `Tabs` guarda la pestaña activa en un estado y la comparte con un **Context privado** (Nivel 09).
3. `Tabs.Pestania` usa la clase `.chip activo` si es la seleccionada. `Tabs.Panel` solo se pinta si su `valor` es el activo.
4. Asigna los subcomponentes con `Tabs.Lista = Lista`, etc. (o con `Object.assign`).
5. Usa el componente dos veces en la página con pestañas distintas: son independientes.
6. Accesibilidad: agrega `role="tablist"`, `role="tab"`, `aria-selected` y `role="tabpanel"`.

**Comprueba en el navegador**

- [ ] Las dos instancias de `Tabs` no se afectan entre sí.
- [ ] Puedes poner cualquier JSX dentro de cada `Tabs.Panel`.

**Reto extra:** navega entre pestañas con las flechas ← → del teclado.
