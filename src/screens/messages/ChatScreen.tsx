import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { conversations } from '../../data/messages';
import { users } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'Chat'>;

export function ChatScreen({ route, navigation }: Props) {
  const convo = conversations.find((c) => c.id === route.params.conversationId)!;
  const otherId = convo.participantes.find((p) => p !== 'u1') ?? 'u2';
  const other = users.find((u) => u.id === otherId)!;
  const [text, setText] = useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Avatar uri={other.avatar} nombre={other.nombre} size={36} />
          <Text style={styles.headerName}>{other.nombre}</Text>
        </View>
      </SafeAreaView>
      <FlatList
        data={convo.mensajes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        renderItem={({ item }) => {
          const isMe = item.senderId === 'u1';
          return (
            <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
              <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>{item.texto}</Text>
              <Text style={styles.bubbleTime}>{item.timestamp}</Text>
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
          />
          <TouchableOpacity style={styles.sendBtn} onPress={() => setText('')}>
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
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, paddingHorizontal: spacing.base, paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, ...typography.body, color: colors.text, backgroundColor: colors.greenWash, borderRadius: 20, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, maxHeight: 120 },
  sendBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.greenDeep, alignItems: 'center', justifyContent: 'center' },
});
