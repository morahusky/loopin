import { create } from 'zustand';

export interface CartItem {
  productId: string;
  cantidad: number;
}

interface AppState {
  favoritos: string[];
  guardados: string[];
  descartados: string[];
  carrito: CartItem[];
  toggleFavorito: (productId: string) => void;
  toggleGuardado: (productId: string) => void;
  descartar: (productId: string) => void;
  restaurarFeed: () => void;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  incrementarCantidad: (productId: string) => void;
  decrementarCantidad: (productId: string) => void;
  vaciarCarrito: () => void;
}

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export const useAppStore = create<AppState>((set) => ({
  favoritos: [],
  guardados: [],
  descartados: [],
  carrito: [],
  toggleFavorito: (productId) => set((s) => ({ favoritos: toggle(s.favoritos, productId) })),
  toggleGuardado: (productId) => set((s) => ({ guardados: toggle(s.guardados, productId) })),
  descartar: (productId) => set((s) => ({ descartados: [...s.descartados, productId] })),
  restaurarFeed: () => set({ descartados: [] }),
  addToCart: (productId) =>
    set((s) => {
      const existe = s.carrito.find((i) => i.productId === productId);
      if (existe) {
        return {
          carrito: s.carrito.map((i) =>
            i.productId === productId ? { ...i, cantidad: i.cantidad + 1 } : i
          ),
        };
      }
      return { carrito: [...s.carrito, { productId, cantidad: 1 }] };
    }),
  removeFromCart: (productId) =>
    set((s) => ({ carrito: s.carrito.filter((i) => i.productId !== productId) })),
  incrementarCantidad: (productId) =>
    set((s) => ({
      carrito: s.carrito.map((i) =>
        i.productId === productId ? { ...i, cantidad: i.cantidad + 1 } : i
      ),
    })),
  decrementarCantidad: (productId) =>
    set((s) => ({
      carrito: s.carrito.map((i) =>
        i.productId === productId ? { ...i, cantidad: Math.max(1, i.cantidad - 1) } : i
      ),
    })),
  vaciarCarrito: () => set({ carrito: [] }),
}));
