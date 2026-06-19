import { create } from 'zustand';
import { conversations as seedConversations, Conversation, Message } from '../data/messages';
import { currentUser } from '../data/users';

// Conversación enriquecida con estado local (no leídos + orden interno para
// reordenar la lista por actividad reciente, ya que los timestamps son strings).
export interface ChatConversation extends Conversation {
  noLeidos: number;
  orden: number;
}

interface MessagesState {
  conversations: ChatConversation[];
  enviarMensaje: (conversationId: string, texto: string) => void;
  agregarRespuesta: (conversationId: string, texto: string) => void;
  marcarLeida: (conversationId: string) => void;
  obtenerOCrearConversacion: (otherUserId: string) => string;
}

// Hora actual en formato "HH:MM".
function horaActual(): string {
  const ahora = new Date();
  const hh = ahora.getHours().toString().padStart(2, '0');
  const mm = ahora.getMinutes().toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

let contadorMensajes = 1000;
function nuevoMensajeId(): string {
  contadorMensajes += 1;
  return `m${contadorMensajes}`;
}

// Cuenta los mensajes finales del otro participante (racha sin respuesta mía)
// como no leídos iniciales, para que el seed tenga badges realistas.
function noLeidosIniciales(convo: Conversation): number {
  let count = 0;
  for (let i = convo.mensajes.length - 1; i >= 0; i -= 1) {
    if (convo.mensajes[i].senderId === currentUser.id) break;
    count += 1;
  }
  return count;
}

const conversacionesIniciales: ChatConversation[] = seedConversations.map((c, i) => ({
  ...c,
  noLeidos: noLeidosIniciales(c),
  // El seed conserva su orden original; mayor índice = más antiguo.
  orden: seedConversations.length - i,
}));

function ordenarPorReciente(lista: ChatConversation[]): ChatConversation[] {
  return [...lista].sort((a, b) => b.orden - a.orden);
}

export const useMessagesStore = create<MessagesState>((set, get) => ({
  conversations: conversacionesIniciales,

  enviarMensaje: (conversationId, texto) =>
    set((s) => {
      const timestamp = horaActual();
      const mensaje: Message = {
        id: nuevoMensajeId(),
        senderId: currentUser.id,
        texto,
        timestamp,
      };
      const conversations = s.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              mensajes: [...c.mensajes, mensaje],
              ultimoMensaje: texto,
              timestamp,
              orden: Date.now(),
            }
          : c
      );
      return { conversations: ordenarPorReciente(conversations) };
    }),

  agregarRespuesta: (conversationId, texto) =>
    set((s) => {
      const timestamp = horaActual();
      const conversations = s.conversations.map((c) => {
        if (c.id !== conversationId) return c;
        const otroId = c.participantes.find((p) => p !== currentUser.id) ?? currentUser.id;
        const mensaje: Message = {
          id: nuevoMensajeId(),
          senderId: otroId,
          texto,
          timestamp,
        };
        return {
          ...c,
          mensajes: [...c.mensajes, mensaje],
          ultimoMensaje: texto,
          timestamp,
          orden: Date.now(),
          noLeidos: c.noLeidos + 1,
        };
      });
      return { conversations: ordenarPorReciente(conversations) };
    }),

  marcarLeida: (conversationId) =>
    set((s) => ({
      conversations: s.conversations.map((c) =>
        c.id === conversationId ? { ...c, noLeidos: 0 } : c
      ),
    })),

  obtenerOCrearConversacion: (otherUserId) => {
    const existente = get().conversations.find(
      (c) =>
        c.participantes.includes(otherUserId) &&
        c.participantes.includes(currentUser.id)
    );
    if (existente) return existente.id;

    const id = `c${Date.now()}`;
    const nueva: ChatConversation = {
      id,
      participantes: [currentUser.id, otherUserId],
      mensajes: [],
      ultimoMensaje: '',
      timestamp: horaActual(),
      noLeidos: 0,
      orden: Date.now(),
    };
    set((s) => ({ conversations: ordenarPorReciente([...s.conversations, nueva]) }));
    return id;
  },
}));
