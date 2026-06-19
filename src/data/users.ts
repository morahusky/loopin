export interface User {
  id: string;
  nombre: string;
  handle: string;
  avatar: string;
  ciudad: string;
  rol: 'buyer' | 'seller';
  impacto: number;
  valoracion: number;
  // Coordenadas (mock) para el mapa. Solo vendedores.
  lat?: number;
  lng?: number;
}

// Ubicación (mock) del comprador, usada para centrar el mapa.
export const userLocation = { lat: 40.4168, lng: -3.7038 };

export const users: User[] = [
  {
    id: 'u1',
    nombre: 'María López',
    handle: '@marialopez',
    avatar: 'https://i.pravatar.cc/150?img=47',
    ciudad: 'Madrid',
    rol: 'buyer',
    impacto: 23,
    valoracion: 4.8,
  },
  {
    id: 'u2',
    nombre: 'Álvaro Moreno',
    handle: '@alvaromoreno',
    avatar: 'https://i.pravatar.cc/150?img=12',
    ciudad: 'Madrid',
    rol: 'seller',
    impacto: 73,
    valoracion: 4.9,
    lat: 40.418,
    lng: -3.7045,
  },
  {
    id: 'u3',
    nombre: 'Costura Creativa',
    handle: '@costuracreativa',
    avatar: 'https://i.pravatar.cc/150?img=32',
    ciudad: 'Barcelona',
    rol: 'seller',
    impacto: 41,
    valoracion: 4.7,
    lat: 40.425,
    lng: -3.695,
  },
  {
    id: 'u4',
    nombre: 'Telas Naturales',
    handle: '@telasnaturales',
    avatar: 'https://i.pravatar.cc/150?img=25',
    ciudad: 'Valencia',
    rol: 'seller',
    impacto: 58,
    valoracion: 4.6,
    lat: 40.409,
    lng: -3.712,
  },
  {
    id: 'u5',
    nombre: 'Upcycling Madrid',
    handle: '@upcyclingmadrid',
    avatar: 'https://i.pravatar.cc/150?img=18',
    ciudad: 'Madrid',
    rol: 'seller',
    impacto: 102,
    valoracion: 5.0,
    lat: 40.43,
    lng: -3.69,
  },
];

export const currentUser: User = users[0];

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}
