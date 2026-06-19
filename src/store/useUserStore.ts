import { create } from 'zustand';
import { User, currentUser } from '../data/users';

export interface Address {
  id: string;
  etiqueta: string;
  calle: string;
  ciudad: string;
  cp: string;
}

// Campos del usuario que se pueden editar desde el perfil (mock, sin backend).
export type EditableUserFields = Pick<User, 'nombre' | 'handle' | 'ciudad'>;

interface UserState {
  user: User;
  direcciones: Address[];
  updateUser: (changes: EditableUserFields) => void;
  addDireccion: (dir: Omit<Address, 'id'>) => void;
  removeDireccion: (id: string) => void;
}

const direccionesIniciales: Address[] = [
  { id: 'd1', etiqueta: 'Casa', calle: 'Calle de Fuencarral 78', ciudad: 'Madrid', cp: '28004' },
  { id: 'd2', etiqueta: 'Trabajo', calle: 'Paseo de la Castellana 200', ciudad: 'Madrid', cp: '28046' },
];

export const useUserStore = create<UserState>((set) => ({
  // Partimos del usuario mock y lo mantenemos editable en memoria.
  user: { ...currentUser },
  direcciones: direccionesIniciales,
  updateUser: (changes) =>
    set((s) => ({ user: { ...s.user, ...changes } })),
  addDireccion: (dir) =>
    set((s) => ({ direcciones: [...s.direcciones, { ...dir, id: `d${Date.now()}` }] })),
  removeDireccion: (id) =>
    set((s) => ({ direcciones: s.direcciones.filter((d) => d.id !== id) })),
}));
