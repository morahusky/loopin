import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { conversations } from '../../data/messages';
import { users } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';

export function MessagesListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mensajes</Text>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          placeholder="Buscar conversaciones..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const otherId = item.participantes.find((p) => p !== 'u1') ?? 'u2';
          const other = users.find((u) => u.id === otherId)!;
          return (
            <TouchableOpacity
              style={styles.convo}
              onPress={() => navigation.navigate('Chat', { conversationId: item.id })}
            >
              <Avatar uri={other.avatar} nombre={other.nombre} size={48} />
              <View style={styles.convoInfo}>
                <View style={styles.convoTop}>
                  <Text style={styles.convoName}>{other.nombre}</Text>
                  <Text style={styles.convoTime}>{item.timestamp}</Text>
                </View>
                <Text style={styles.convoLast} numberOfLines={1}>{item.ultimoMensaje}</Text>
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
  convoLast: { ...typography.small, color: colors.textMuted },
  separator: { height: 1, backgroundColor: colors.border, marginLeft: 80 },
});
