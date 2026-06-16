export interface Order {
  id: string;
  productoId: string;
  compradorId: string;
  vendedorId: string;
  estado: 'pendiente' | 'confirmado' | 'enviado' | 'entregado' | 'cancelado';
  fecha: string;
  total: number;
}

export const orders: Order[] = [
  {
    id: 'o1',
    productoId: 'p1',
    compradorId: 'u1',
    vendedorId: 'u2',
    estado: 'entregado',
    fecha: '2026-05-20',
    total: 25.0,
  },
  {
    id: 'o2',
    productoId: 'p3',
    compradorId: 'u1',
    vendedorId: 'u2',
    estado: 'enviado',
    fecha: '2026-06-01',
    total: 36.0,
  },
  {
    id: 'o3',
    productoId: 'p6',
    compradorId: 'u1',
    vendedorId: 'u3',
    estado: 'confirmado',
    fecha: '2026-06-10',
    total: 32.0,
  },
  {
    id: 'o4',
    productoId: 'p2',
    compradorId: 'u1',
    vendedorId: 'u3',
    estado: 'pendiente',
    fecha: '2026-06-14',
    total: 9.0,
  },
  {
    id: 'o5',
    productoId: 'p7',
    compradorId: 'u1',
    vendedorId: 'u5',
    estado: 'entregado',
    fecha: '2026-05-05',
    total: 20.0,
  },
];
