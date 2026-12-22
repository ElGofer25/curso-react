## 69.
* Recomendable tener un .tsx donde vivan los componentes importados para evitar usar 'mucho' el main.tsx
* Se recomienda siempre usar el id y el key en nuestras iteraciones: Por qué?
* El '.mock' nos indica 'data ficticia'

## 70. Pensemos en componentes
* La idea es 'dividir' la app en una serie de componentes. Para ello hay que pensar 'Tiene relación DIRECTA con la app o es genérico'?
* En el folder 'shared' pondremos todo lo que no este relacionado estrechamente con los gifs o con autenticación, productos o clientes.

## 72.Manejo de estado -- Busquedas previas
* Uso del useState

[constante, función para actualizar] = Estado inicial --> ts`const [first, setfirst] = useState(second)`
* La constante es lo que nosotros mostramos en pantalla
* La función nos sirve para actualizar la variable
* Cómo podemos mandar una función a un componente? Para ello 