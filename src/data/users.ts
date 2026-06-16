export interface User {
  id: string;
  nombre: string;
  handle: string;
  avatar: string;
  ciudad: string;
  rol: 'buyer' | 'seller';
  impacto: number;
  valoracion: number;
}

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
  },
];

export const currentUser: User = users[0];
