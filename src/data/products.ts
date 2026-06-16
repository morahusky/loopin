export interface Product {
  id: string;
  nombre: string;
  precio: number;
  precioOriginal: number;
  descuento: number;
  talla: string;
  categoria: string;
  tags: string[];
  descripcion: string;
  stock: number;
  imagenes: string[];
  vendedorId: string;
  ciudad: string;
}

export const products: Product[] = [
  {
    id: 'p1',
    nombre: 'Chaqueta lino beige',
    precio: 25.0,
    precioOriginal: 42.0,
    descuento: 40,
    talla: 'M',
    categoria: 'Ropa',
    tags: ['Lino', 'Verano', 'Casual'],
    descripcion: 'Chaqueta de lino natural, perfecta para el verano. Talla M, estado impecable.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
    ],
    vendedorId: 'u2',
    ciudad: 'Madrid',
  },
  {
    id: 'p2',
    nombre: 'Pack retales algodón',
    precio: 9.0,
    precioOriginal: 20.0,
    descuento: 55,
    talla: '1 ud',
    categoria: 'Materiales textiles',
    tags: ['Algodón', 'Retales', 'DIY'],
    descripcion: 'Pack de retales de algodón orgánico, ideales para proyectos DIY y costura creativa.',
    stock: 5,
    imagenes: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    ],
    vendedorId: 'u3',
    ciudad: 'Barcelona',
  },
  {
    id: 'p3',
    nombre: 'Tela lino verde salvia',
    precio: 12.0,
    precioOriginal: 18.0,
    descuento: 33,
    talla: 'x metro',
    categoria: 'Materiales textiles',
    tags: ['Lino', 'Verde', 'Verano'],
    descripcion: 'Tela 100% lino. Ideal para prendas de verano, camisas, vestidos, hogar...',
    stock: 8,
    imagenes: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    ],
    vendedorId: 'u2',
    ciudad: 'Madrid',
  },
  {
    id: 'p4',
    nombre: 'Vestido punto negro',
    precio: 18.0,
    precioOriginal: 35.0,
    descuento: 49,
    talla: 'S - 2 unidades',
    categoria: 'Ropa',
    tags: ['Punto', 'Negro', 'Básico'],
    descripcion: 'Vestido de punto elástico negro, talla S. Dos unidades disponibles.',
    stock: 2,
    imagenes: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    ],
    vendedorId: 'u5',
    ciudad: 'Madrid',
  },
  {
    id: 'p5',
    nombre: 'Camisa oxford azul',
    precio: 15.0,
    precioOriginal: 40.0,
    descuento: 62,
    talla: 'L',
    categoria: 'Ropa',
    tags: ['Oxford', 'Azul', 'Formal'],
    descripcion: 'Camisa oxford 100% algodón, talla L. Perfecta para look smart casual.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
    ],
    vendedorId: 'u4',
    ciudad: 'Valencia',
  },
  {
    id: 'p6',
    nombre: 'Bolso piel vegana',
    precio: 32.0,
    precioOriginal: 65.0,
    descuento: 51,
    talla: 'Único',
    categoria: 'Complementos',
    tags: ['Piel vegana', 'Bolso', 'Sostenible'],
    descripcion: 'Bolso de piel vegana en color camel. Interior forrado con compartimentos.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
    ],
    vendedorId: 'u3',
    ciudad: 'Barcelona',
  },
  {
    id: 'p7',
    nombre: 'Zapatillas canvas blancas',
    precio: 20.0,
    precioOriginal: 50.0,
    descuento: 60,
    talla: '38',
    categoria: 'Calzado',
    tags: ['Canvas', 'Blanco', 'Casual'],
    descripcion: 'Zapatillas de canvas blancas talla 38. Apenas usadas, sin manchas.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400',
    ],
    vendedorId: 'u5',
    ciudad: 'Madrid',
  },
  {
    id: 'p8',
    nombre: 'Lote ropa bebé 3-6m',
    precio: 22.0,
    precioOriginal: 80.0,
    descuento: 72,
    talla: '3-6 meses',
    categoria: 'Lotes',
    tags: ['Bebé', 'Lote', 'Algodón'],
    descripcion: 'Lote de 8 prendas para bebé talla 3-6 meses. Todo en perfecto estado.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400',
    ],
    vendedorId: 'u4',
    ciudad: 'Valencia',
  },
  {
    id: 'p9',
    nombre: 'Abrigo lana gris',
    precio: 45.0,
    precioOriginal: 120.0,
    descuento: 62,
    talla: 'M',
    categoria: 'Ropa',
    tags: ['Lana', 'Gris', 'Invierno'],
    descripcion: 'Abrigo de lana merina talla M. Calidad premium, poco uso.',
    stock: 1,
    imagenes: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400',
    ],
    vendedorId: 'u2',
    ciudad: 'Madrid',
  },
  {
    id: 'p10',
    nombre: 'Pantalón lino beige',
    precio: 28.0,
    precioOriginal: 60.0,
    descuento: 53,
    talla: 'L',
    categoria: 'Ropa',
    tags: ['Lino', 'Beige', 'Verano'],
    descripcion: 'Pantalón palazzo de lino talla L. Ideal para verano, fresco y cómodo.',
    stock: 2,
    imagenes: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4923?w=400',
    ],
    vendedorId: 'u3',
    ciudad: 'Barcelona',
  },
];
