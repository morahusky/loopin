import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { FeedCard } from '../../components/FeedCard';
import { useAppStore } from '../../store/useAppStore';
import { useUserStore } from '../../store/useUserStore';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const TABS = ['Para ti', 'Cerca de ti', 'Oportunidades'] as const;
type TabKey = (typeof TABS)[number];

export function FeedScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('Para ti');

  const favoritos = useAppStore((s) => s.favoritos);
  const guardados = useAppStore((s) => s.guardados);
  const descartados = useAppStore((s) => s.descartados);
  const toggleFavorito = useAppStore((s) => s.toggleFavorito);
  const toggleGuardado = useAppStore((s) => s.toggleGuardado);
  const descartar = useAppStore((s) => s.descartar);
  const restaurarFeed = useAppStore((s) => s.restaurarFeed);
  const ciudad = useUserStore((s) => s.user.ciudad);

  const feed = useMemo(() => {
    const visibles = products.filter((p) => !descartados.includes(p.id));
    if (activeTab === 'Cerca de ti') {
      return visibles.filter((p) => p.ciudad === ciudad);
    }
    if (activeTab === 'Oportunidades') {
      return [...visibles].sort((a, b) => b.descuento - a.descuento);
    }
    return visibles;
  }, [activeTab, descartados, ciudad]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.logo}>loopin</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Cart')}
          activeOpacity={0.7}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Ver carrito"
        >
          <Ionicons name="bag-outline" size={24} color={colors.greenDeep} />
        </TouchableOpacity>
      </View>
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tab}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={feed}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FeedCard
            product={item}
            esFavorito={favoritos.includes(item.id)}
            esGuardado={guardados.includes(item.id)}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            onDescartar={() => descartar(item.id)}
            onFavorito={() => toggleFavorito(item.id)}
            onGuardar={() => toggleGuardado(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="leaf-outline" size={48} color={colors.greenLight} />
            <Text style={styles.emptyTitle}>No hay más prendas por aquí</Text>
            <Text style={styles.emptyText}>Has visto todo lo disponible en esta sección.</Text>
            {descartados.length > 0 && (
              <TouchableOpacity onPress={restaurarFeed} style={styles.resetBtn} activeOpacity={0.8}>
                <Text style={styles.resetText}>Volver a ver descartadas</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  logo: {
    ...typography.logo,
    fontSize: 26,
    color: colors.greenDeep,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  tab: {
    paddingVertical: spacing.md,
    marginRight: spacing.lg,
    alignItems: 'center',
  },
  tabText: { ...typography.body, color: colors.textMuted },
  tabTextActive: { color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.greenDeep,
    borderRadius: 1,
  },
  list: { padding: spacing.base, gap: spacing.lg },
  empty: {
    alignItems: 'center',
    paddingTop: spacing.xxxl,
    gap: spacing.sm,
  },
  emptyTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginTop: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: spacing.base,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: colors.greenBrand,
  },
  resetText: {
    ...typography.body,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.greenBrand,
  },
});
