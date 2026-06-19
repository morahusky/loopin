import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { orders } from '../../data/orders';
import { ScreenHeader } from '../../components/ScreenHeader';
import { EmptyState } from '../../components/EmptyState';
import { NetworkImage } from '../../components/NetworkImage';
import { Toast } from '../../components/Toast';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { SELLER_ID } from './sellerData';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerProducts'>;

const TABS = ['Activos', 'Vendidos'] as const;
type Tab = (typeof TABS)[number];

const PROXIMAMENTE = 'La publicación de prendas llegará con el backend de Loopin.';

export function SellerProductsScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('Activos');
  const [toast, setToast] = useState('');

  const sellerProducts = products.filter((p) => p.vendedorId === SELLER_ID);
  const vendidosIds = new Set(
    orders.filter((o) => o.vendedorId === SELLER_ID).map((o) => o.productoId)
  );

  const data =
    activeTab === 'Vendidos'
      ? sellerProducts.filter((p) => vendidosIds.has(p.id))
      : sellerProducts;

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Mis productos"
        onBack={() => navigation.goBack()}
        right={
          <TouchableOpacity
            hitSlop={8}
            activeOpacity={0.7}
            onPress={() => setToast(PROXIMAMENTE)}
            accessibilityRole="button"
            accessibilityLabel="Subir producto"
          >
            <Ionicons name="add-circle" size={28} color={colors.greenDeep} />
          </TouchableOpacity>
        }
      />

      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tab}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListEmptyComponent={
          <EmptyState icon="shirt-outline" title="No hay productos en esta pestaña." />
        }
        renderItem={({ item }) => {
          const vendido = vendidosIds.has(item.id);
          return (
            <TouchableOpacity
              style={styles.productRow}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            >
              <NetworkImage uri={item.imagenes[0]} style={styles.productImage} />
              <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{item.nombre}</Text>
                <Text style={styles.productSub}>Talla {item.talla} · {item.stock} en stock</Text>
                <Text style={styles.productPrice}>{item.precio.toFixed(2).replace('.', ',')} €</Text>
              </View>
              <View style={[styles.badge, vendido ? styles.badgeSold : styles.badgeActive]}>
                <Text style={[styles.badgeText, vendido && styles.badgeTextSold]}>
                  {vendido ? 'Vendido' : 'Activa'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <Toast message={toast} onHide={() => setToast('')} icon="information-circle" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  tabs: { flexDirection: 'row', paddingHorizontal: spacing.base, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: { paddingVertical: spacing.md, marginRight: spacing.lg, alignItems: 'center' },
  tabText: { ...typography.body, color: colors.textMuted },
  tabTextActive: { color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: colors.greenDeep, borderRadius: 1 },
  list: { padding: spacing.base },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.white, borderRadius: 12, padding: spacing.md },
  productImage: { width: 64, height: 64, borderRadius: 10, backgroundColor: colors.greenPale },
  productInfo: { flex: 1, gap: 2 },
  productName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  productSub: { ...typography.small, color: colors.textMuted },
  productPrice: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  badge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: 6 },
  badgeActive: { backgroundColor: colors.greenPale },
  badgeSold: { backgroundColor: colors.greenDeep },
  badgeText: { ...typography.small, color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  badgeTextSold: { color: colors.white },
});
