// Tipos de las respuestas de https://jsonplaceholder.typicode.com
export interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// Tipos de https://dummyjson.com/products/search?q=...
export interface ProductoDummy {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export interface RespuestaBusqueda {
  products: ProductoDummy[];
  total: number;
}
