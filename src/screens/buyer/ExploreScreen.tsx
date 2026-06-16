import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const CATEGORIES = [
  { label: 'Ropa', icon: 'shirt-outline' as const },
  { label: 'Calzado', icon: 'footsteps-outline' as const },
  { label: 'Complementos', icon: 'bag-outline' as const },
  { label: 'Materiales textiles', icon: 'layers-outline' as const },
  { label: 'Lotes', icon: 'cube-outline' as const },
  { label: 'Mapa', icon: 'map-outline' as const },
];

export function ExploreScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explora</Text>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput
            placeholder="Buscar productos, marcas, tiendas..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
          />
        </View>
        <View style={styles.grid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.label}
              style={styles.categoryCard}
              onPress={() => cat.label === 'Mapa' ? navigation.navigate('Map') : null}
              activeOpacity={0.8}
            >
              <View style={styles.categoryIcon}>
                <Ionicons name={cat.icon} size={28} color={colors.greenDeep} />
              </View>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.communitySection}>
          <Text style={styles.sectionTitle}>Comunidad</Text>
          <Text style={styles.sectionSubtitle}>Guías, eventos y más</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base },
  title: { ...typography.title, color: colors.text, marginBottom: spacing.base },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  searchInput: { ...typography.body, flex: 1, color: colors.text },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  categoryCard: {
    width: '30%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: { ...typography.small, color: colors.text, textAlign: 'center' },
  communitySection: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
  sectionSubtitle: { ...typography.small, color: colors.textMuted },
});
