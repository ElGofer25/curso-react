# Cómo generar los apuntes

Guía para convertir las ideas sueltas de una clase en un apunte claro, sin perder las ideas originales. Sirve para hacerlo a mano o para pedírselo a una IA.

## 1. Escribe tus ideas durante la clase

En `Apuntes.md`, crea una sección por clase y anota ideas o preguntas. No tienen que estar completas ni bien redactadas.

```md
## 74. useEffect - Debounce
* Qué es y para que sirve?
* Cómo se usa?
```

## 2. Genera el apunte

El apunte va **debajo de todas las ideas de la sección**, no debajo de cada una:

```md
## Número. Título de la clase
* Idea o pregunta original
* Idea o pregunta original

### 📝 Apunte

Un solo texto que conecta y responde todas las ideas.

> 🏋️ **Practica:** ejercicios relacionados.
```

**Reglas:**

1. **No tocar las ideas originales.** No se borran, corrigen, completan ni reordenan. Son la lista para comprobar el apunte.
2. **Cubrir todas las ideas.** Las preguntas se responden y las frases incompletas se completan dentro del apunte.
3. **Ordenar para que se entienda.** El apunte puede seguir un orden distinto al de las ideas.
4. **Corregir en el apunte.** Si una idea es imprecisa, se explica la versión correcta sin editar la original.
5. **Usar el código del proyecto.** Si el ejemplo todavía no existe en `src/`, se avisa al entregar el apunte.
6. **Mantenerse en el tema.** Solo se agrega información extra si evita un error común o ayuda a entender la idea.

## 3. Cómo explicar cada concepto

Usa solo los pasos que hagan falta:

1. **Qué es**, en una o dos frases sencillas.
2. **Para qué sirve** o qué problema resuelve.
3. **Ejemplo corto**, de preferencia con código del proyecto.
4. **Error común**, si existe uno importante.

Las tablas sirven para comparar, las listas para puntos independientes y los párrafos para explicar un porqué.

## 4. Revisa el resultado

- [ ] Las ideas originales siguen intactas.
- [ ] Cada idea aparece explicada y cada pregunta tiene respuesta.
- [ ] Hay un solo apunte por sección, después de las ideas.
- [ ] Los ejemplos son correctos y coinciden con el proyecto.
- [ ] No hay información repetida ni temas que no vienen al caso.
- [ ] Puedes explicar la sección con tus palabras después de leerla.

Para confirmar que no se borró ninguna idea, haz un commit de tus ideas **antes** de generar el apunte y después ejecuta:

```bash
git diff Apuntes.md
```

No debe haber ideas en las líneas que empiezan con `-`. La última línea del archivo puede aparecer con `-` y `+` aunque su texto sea igual, si antes no terminaba con un salto de línea.

## 5. Prompt para reutilizar

```text
Lee Guia-apuntes.md y revisa el código de src/.
Genera en Apuntes.md el apunte de las secciones que todavía no tengan "### 📝 Apunte".
No modifiques mis ideas ni los apuntes que ya existen.
Al final, dime qué ideas corregiste y qué ejemplos todavía no están en el código.
```
