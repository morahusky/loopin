export interface Message {
  id: string;
  senderId: string;
  texto: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participantes: string[];
  mensajes: Message[];
  ultimoMensaje: string;
  timestamp: string;
}

export const conversations: Conversation[] = [
  {
    id: 'c1',
    participantes: ['u1', 'u2'],
    ultimoMensaje: '¡Perfecto te esperamos 😊',
    timestamp: '10:30',
    mensajes: [
      { id: 'm1', senderId: 'u1', texto: 'Hola, ¿sigue disponible la chaqueta?', timestamp: '10:15' },
      { id: 'm2', senderId: 'u2', texto: 'Sí, está disponible. ¿Cuándo quieres pasarte?', timestamp: '10:20' },
      { id: 'm3', senderId: 'u1', texto: 'Esta tarde si puede ser', timestamp: '10:28' },
      { id: 'm4', senderId: 'u2', texto: '¡Perfecto te esperamos 😊', timestamp: '10:30' },
    ],
  },
  {
    id: 'c2',
    participantes: ['u1', 'u3'],
    ultimoMensaje: '¿Te llegó el paquete?',
    timestamp: 'Ayer',
    mensajes: [
      { id: 'm5', senderId: 'u3', texto: 'Hola, te he enviado el pack de retales hoy', timestamp: 'Ayer 14:00' },
      { id: 'm6', senderId: 'u1', texto: 'Genial, muchas gracias', timestamp: 'Ayer 14:30' },
      { id: 'm7', senderId: 'u3', texto: '¿Te llegó el paquete?', timestamp: 'Ayer 18:00' },
    ],
  },
  {
    id: 'c3',
    participantes: ['u1', 'u4'],
    ultimoMensaje: 'Nuevo lote disponible',
    timestamp: '2 días',
    mensajes: [
      { id: 'm8', senderId: 'u4', texto: 'Nuevo lote disponible', timestamp: 'hace 2 días' },
    ],
  },
];
