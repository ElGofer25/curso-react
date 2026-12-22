const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let llamadas = 0;

// Simula guardar en un servidor: tarda 1 s y falla 1 de cada 3 veces.
export async function simularGuardado<T>(dato: T): Promise<T> {
  await esperar(1000);
  llamadas += 1;
  if (llamadas % 3 === 0) {
    throw new Error('El servidor no respondió. Intenta de nuevo.');
  }
  return dato;
}

export interface Comentario {
  id: number;
  autor: string;
  texto: string;
  likes: number;
}

export const comentariosIniciales: Comentario[] = [
  { id: 1, autor: 'Luis', texto: 'Muy buen tutorial, gracias.', likes: 4 },
  { id: 2, autor: 'María', texto: '¿Alguien probó useOptimistic en producción?', likes: 9 },
  { id: 3, autor: 'Jorge', texto: 'React 19 simplificó mucho los formularios.', likes: 2 },
];
