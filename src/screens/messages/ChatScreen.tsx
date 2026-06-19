import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { getUserById, currentUser } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { useMessagesStore } from '../../store/useMessagesStore';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'Chat'>;

export function ChatScreen({ route, navigation }: Props) {
  const { conversationId } = route.params;
  const convo = useMessagesStore((s) =>
    s.conversations.find((c) => c.id === conversationId)
  );
  const enviarMensaje = useMessagesStore((s) => s.enviarMensaje);
  const agregarRespuesta = useMessagesStore((s) => s.agregarRespuesta);
  const marcarLeida = useMessagesStore((s) => s.marcarLeida);

  const [text, setText] = useState('');
  const listRef = useRef<FlatList>(null);

  const otherId = convo?.participantes.find((p) => p !== currentUser.id) ?? '';
  const other = getUserById(otherId);

  // Marcar como leída al abrir el chat.
  useEffect(() => {
    marcarLeida(conversationId);
  }, [conversationId, marcarLeida]);

  // Scroll al final cuando cambia el número de mensajes.
  const numMensajes = convo?.mensajes.length ?? 0;
  useEffect(() => {
    if (numMensajes > 0) {
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }
  }, [numMensajes]);

  if (!convo) return null;

  function handleSend() {
    const texto = text.trim();
    if (!texto) return;
    enviarMensaje(conversationId, texto);
    setText('');
    // Auto-respuesta mock del vendedor; el chat está abierto, así que la
    // marcamos leída tras añadirla para no acumular badge.
    setTimeout(() => {
      agregarRespuesta(conversationId, 'Te respondo enseguida 😊');
      marcarLeida(conversationId);
    }, 1400);
  }

  const puedeEnviar = text.trim().length > 0;

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Volver"
          >
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          {other && <Avatar uri={other.avatar} nombre={other.nombre} size={36} />}
          <Text style={styles.headerName}>{other?.nombre ?? 'Conversación'}</Text>
        </View>
      </SafeAreaView>
      <FlatList
        ref={listRef}
        data={convo.mensajes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
        renderItem={({ item }) => {
          const isMe = item.senderId === currentUser.id;
          return (
            <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
              <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>{item.texto}</Text>
              <Text style={[styles.bubbleTime, isMe && styles.bubbleTimeMe]}>{item.timestamp}</Text>
            </View>
          );
        }}
      />
      <SafeAreaView edges={['bottom']}>
        <View style={styles.inputBar}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Escribe un mensaje..."
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            multiline
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !puedeEnviar && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!puedeEnviar}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Enviar mensaje"
          >
            <Ionicons name="send" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.base, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerName: { ...typography.subtitle, color: colors.text },
  messagesList: { padding: spacing.base, gap: spacing.md },
  bubble: { maxWidth: '75%', padding: spacing.md, borderRadius: 16 },
  bubbleMe: { backgroundColor: colors.greenDeep, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleOther: { backgroundColor: colors.greenWash, alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  bubbleText: { ...typography.body, color: colors.text },
  bubbleTextMe: { color: colors.white },
  bubbleTime: { ...typography.small, color: colors.textMuted, marginTop: 4, fontSize: 10 },
  bubbleTimeMe: { color: colors.greenLight },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, paddingHorizontal: spacing.base, paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, ...typography.body, color: colors.text, backgroundColor: colors.greenWash, borderRadius: 20, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, maxHeight: 120 },
  sendBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.greenDeep, alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { backgroundColor: colors.greenLight, opacity: 0.6 },
});
