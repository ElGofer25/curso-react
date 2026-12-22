export interface Perfil {
  nombre: string;
  apellido: string;
  puesto: string;
  anioNacimiento: number;
  habilidades: string[];
  disponible: boolean;
  sitioWeb?: string;
  proyectosPublicados: number;
}

export const perfil: Perfil = {
  nombre: 'Ana',
  apellido: 'Torres',
  puesto: 'Desarrollador Frontend',
  anioNacimiento: 1995,
  habilidades: ['JavaScript', 'TypeScript', 'React', 'CSS', 'Git'],
  disponible: true,
  sitioWeb: 'https://github.com',
  proyectosPublicados: 0,
};

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

export const productos: Producto[] = [
  { id: 1, nombre: 'Teclado mecánico', categoria: 'Periféricos', precio: 1299, stock: 12 },
  { id: 2, nombre: 'Mouse inalámbrico', categoria: 'Periféricos', precio: 499, stock: 3 },
  { id: 3, nombre: 'Monitor 27"', categoria: 'Pantallas', precio: 5899, stock: 0 },
  { id: 4, nombre: 'Audífonos', categoria: 'Audio', precio: 899.5, stock: 7 },
  { id: 5, nombre: 'Webcam HD', categoria: 'Video', precio: 749, stock: 1 },
  { id: 6, nombre: 'Base para laptop', categoria: 'Accesorios', precio: 349, stock: 20 },
];

export const productosVacios: Producto[] = [];
