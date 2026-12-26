export interface UsuarioSesion {
  id: number;
  nombre: string;
  rol: 'admin' | 'lector';
}

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Simula una API de login: tarda 800 ms y solo acepta admin / 1234.
export async function simularLogin(usuario: string, password: string): Promise<UsuarioSesion> {
  await esperar(800);
  if (usuario === 'admin' && password === '1234') {
    return { id: 1, nombre: 'Administrador', rol: 'admin' };
  }
  throw new Error('Usuario o contraseña incorrectos');
}
