export interface Empleado {
  id: number;
  nombre: string;
  departamento: string;
  salario: number;
}

const departamentos = ['Ventas', 'Ingeniería', 'Diseño', 'Soporte', 'Marketing'];
const nombres = ['Ana', 'Luis', 'María', 'Jorge', 'Sofía', 'Carlos', 'Lucía', 'Pedro', 'Elena', 'Raúl'];
const apellidos = ['García', 'López', 'Martínez', 'Hernández', 'Pérez', 'Sánchez', 'Ramírez', 'Torres'];

// 3,000 empleados generados de forma determinista (siempre los mismos).
export const empleados: Empleado[] = Array.from({ length: 3000 }, (_, i) => ({
  id: i + 1,
  nombre: `${nombres[i % nombres.length]} ${apellidos[(i * 7) % apellidos.length]}`,
  departamento: departamentos[(i * 3) % departamentos.length],
  salario: 12000 + ((i * 7919) % 48000),
}));

export const listaDeDepartamentos = departamentos;

// Bloquea el hilo principal unos milisegundos para simular un cálculo costoso.
export function operacionCostosa(ms = 30): void {
  const inicio = performance.now();
  while (performance.now() - inicio < ms) {
    // esperar a propósito
  }
}
