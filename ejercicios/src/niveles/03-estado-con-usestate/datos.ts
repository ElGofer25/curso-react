export interface Perfil {
  nombre: string;
  ciudad: string;
  preferencias: {
    tema: 'claro' | 'oscuro';
    notificaciones: boolean;
  };
}

export const perfilInicial: Perfil = {
  nombre: 'Ana',
  ciudad: 'Guadalajara',
  preferencias: {
    tema: 'oscuro',
    notificaciones: true,
  },
};

export interface Tarea {
  id: string;
  texto: string;
  completada: boolean;
}

export const tareasIniciales: Tarea[] = [
  { id: 't1', texto: 'Terminar el nivel 02', completada: true },
  { id: 't2', texto: 'Repasar useState', completada: false },
  { id: 't3', texto: 'Hacer la lista de tareas', completada: false },
  { id: 't4', texto: 'Subir cambios a GitHub', completada: false },
];
