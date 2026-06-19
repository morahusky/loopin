import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { getUserById, currentUser } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { useMessagesStore } from '../../store/useMessagesStore';
import { Ionicons } from '@expo/vector-icons';

export function MessagesListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const conversations = useMessagesStore((s) => s.conversations);
  const [query, setQuery] = useState('');

  const filtradas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((c) => {
      const otherId = c.participantes.find((p) => p !== currentUser.id) ?? '';
      const other = getUserById(otherId);
      const nombre = other?.nombre.toLowerCase() ?? '';
      const enMensajes = c.mensajes.some((m) => m.texto.toLowerCase().includes(q));
      return (
        nombre.includes(q) ||
        c.ultimoMensaje.toLowerCase().includes(q) ||
        enMensajes
      );
    });
  }, [conversations, query]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mensajes</Text>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar conversaciones..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={filtradas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No se encontraron conversaciones.</Text>
        }
        renderItem={({ item }) => {
          const otherId = item.participantes.find((p) => p !== currentUser.id) ?? '';
          const other = getUserById(otherId);
          if (!other) return null;
          const noLeido = item.noLeidos > 0;
          return (
            <TouchableOpacity
              style={styles.convo}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Chat', { conversationId: item.id })}
            >
              <Avatar uri={other.avatar} nombre={other.nombre} size={48} />
              <View style={styles.convoInfo}>
                <View style={styles.convoTop}>
                  <Text style={styles.convoName}>{other.nombre}</Text>
                  <Text style={[styles.convoTime, noLeido && styles.convoTimeUnread]}>
                    {item.timestamp}
                  </Text>
                </View>
                <View style={styles.convoBottom}>
                  <Text
                    style={[styles.convoLast, noLeido && styles.convoLastUnread]}
                    numberOfLines={1}
                  >
                    {item.ultimoMensaje || 'Inicia la conversación'}
                  </Text>
                  {noLeido && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.noLeidos}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { paddingHorizontal: spacing.base, paddingTop: spacing.md, paddingBottom: spacing.sm },
  title: { ...typography.title, color: colors.text },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.base,
    marginBottom: spacing.md,
    backgroundColor: colors.greenWash,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: { ...typography.body, flex: 1, color: colors.text },
  convo: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.base, paddingVertical: spacing.md },
  convoInfo: { flex: 1 },
  convoTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  convoName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  convoTime: { ...typography.small, color: colors.textMuted },
  convoTimeUnread: { color: colors.greenBrand, fontFamily: 'DMSans_600SemiBold' },
  convoBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  convoLast: { ...typography.small, color: colors.textMuted, flex: 1 },
  convoLastUnread: { color: colors.text, fontFamily: 'DMSans_600SemiBold' },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    backgroundColor: colors.greenBrand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { ...typography.small, fontSize: 11, color: colors.white, fontFamily: 'DMSans_600SemiBold' },
  separator: { height: 1, backgroundColor: colors.border, marginLeft: 80 },
  empty: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
});
