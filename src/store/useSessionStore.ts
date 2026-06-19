import { create } from 'zustand';
import { CommonActions, NavigationProp } from '@react-navigation/native';

// Rol con el que se ha iniciado sesión. En Loopin comprador y vendedor son
// cuentas distintas (el vendedor es una tienda), así que la sesión determina
// en qué experiencia aterriza la app tras el login.
export type SessionRole = 'buyer' | 'seller';

interface SessionState {
  role: SessionRole;
  setRole: (role: SessionRole) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  role: 'buyer',
  setRole: (role) => set({ role }),
}));

// Cierra la sesión y devuelve a la pantalla de Login, reseteando el stack raíz.
// Se llama desde el panel de vendedor (pero sirve para cualquier rol).
export function logout(navigation: NavigationProp<Record<string, object | undefined>>) {
  useSessionStore.getState().setRole('buyer');
  navigation.getParent()?.dispatch(
    CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] })
  );
}
