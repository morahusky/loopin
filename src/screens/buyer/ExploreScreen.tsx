import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { ProductCard } from '../../components/ProductCard';
import { EmptyState } from '../../components/EmptyState';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const CATEGORIES = [
  { label: 'Ropa', icon: 'shirt-outline' as const, categoria: 'Ropa' },
  { label: 'Calzado', icon: 'footsteps-outline' as const, categoria: 'Calzado' },
  { label: 'Complementos', icon: 'bag-outline' as const, categoria: 'Complementos' },
  { label: 'Materiales textiles', icon: 'layers-outline' as const, categoria: 'Materiales textiles' },
  { label: 'Lotes', icon: 'cube-outline' as const, categoria: 'Lotes' },
  { label: 'Mapa', icon: 'map-outline' as const, categoria: null },
];

export function ExploreScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [categoria, setCategoria] = useState<string | null>(null);

  const filtrando = query.trim().length > 0 || categoria !== null;

  const resultados = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const coincideCategoria = categoria ? p.categoria === categoria : true;
      const coincideQuery = q
        ? p.nombre.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        : true;
      return coincideCategoria && coincideQuery;
    });
  }, [query, categoria]);

  const limpiar = () => {
    setQuery('');
    setCategoria(null);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.headerArea}>
        <Text style={styles.title}>Explora</Text>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput
            placeholder="Buscar productos, marcas, tiendas..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={8}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Limpiar búsqueda"
            >
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {filtrando ? (
        <FlatList
          data={resultados}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.resultsList}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsCount}>
                {resultados.length} resultado{resultados.length === 1 ? '' : 's'}
                {categoria ? ` en ${categoria}` : ''}
              </Text>
              <TouchableOpacity onPress={limpiar} activeOpacity={0.7}>
                <Text style={styles.clearText}>Limpiar</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
              />
            </View>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="Sin resultados"
              text="Prueba con otra búsqueda o categoría."
            />
          }
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.grid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.label}
                style={styles.categoryCard}
                onPress={() => (cat.categoria ? setCategoria(cat.categoria) : navigation.navigate('Map'))}
                activeOpacity={0.8}
              >
                <View style={styles.categoryIcon}>
                  <Ionicons name={cat.icon} size={28} color={colors.greenDeep} />
                </View>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.communitySection} activeOpacity={0.8}>
            <View style={styles.communityText}>
              <Text style={styles.sectionTitle}>Comunidad</Text>
              <Text style={styles.sectionSubtitle}>Guías, eventos y más</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.greenDeep} />
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  headerArea: { paddingHorizontal: spacing.base, paddingTop: spacing.sm },
  content: { paddingHorizontal: spacing.base, paddingBottom: spacing.xl },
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
    marginBottom: spacing.lg,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  communityText: { gap: 4 },
  sectionTitle: { ...typography.subtitle, color: colors.text },
  sectionSubtitle: { ...typography.small, color: colors.textMuted },
  resultsList: { paddingHorizontal: spacing.base, paddingBottom: spacing.xl, gap: spacing.md },
  row: { gap: spacing.md },
  cardWrapper: { flex: 1 },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  resultsCount: { ...typography.body, color: colors.textMuted },
  clearText: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.greenBrand },
});
