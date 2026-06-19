import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { Toast } from '../../components/Toast';
import { getUserById } from '../../data/users';
import { products } from '../../data/products';
import { orders } from '../../data/orders';
import { SELLER_ID } from './sellerData';
import { logout } from '../../store/useSessionStore';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerDashboard'>;

type SellerRoute = 'SellerProducts' | 'SellerOrders' | 'SellerWallet' | 'SellerStats' | 'SellerSettings';

const SECTIONS: { label: string; sub: string; icon: keyof typeof Ionicons.glyphMap; route: SellerRoute }[] = [
  { label: 'Mis productos', sub: 'Gestiona tus prendas y lotes', icon: 'shirt-outline', route: 'SellerProducts' },
  { label: 'Pedidos', sub: 'Ventas por preparar y enviar', icon: 'bag-outline', route: 'SellerOrders' },
  { label: 'Cartera', sub: 'Saldo y retiradas', icon: 'wallet-outline', route: 'SellerWallet' },
  { label: 'Estadísticas', sub: 'Ventas e impacto', icon: 'stats-chart-outline', route: 'SellerStats' },
  { label: 'Configuración', sub: 'Tienda y preferencias', icon: 'settings-outline', route: 'SellerSettings' },
];

export function SellerDashboardScreen({ navigation }: Props) {
  const [toast, setToast] = useState('');
  const seller = getUserById(SELLER_ID)!;
  const sellerProducts = products.filter((p) => p.vendedorId === SELLER_ID);
  const sellerOrders = orders.filter((o) => o.vendedorId === SELLER_ID);
  const ingresos = sellerOrders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { value: `${ingresos.toFixed(0)} €`, label: 'Ingresos' },
    { value: `${sellerOrders.length}`, label: 'Pedidos' },
    { value: `${sellerProducts.length}`, label: 'Productos' },
    { value: `★ ${seller.valoracion}`, label: 'Valoración' },
  ];

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Mi tienda"
        right={
          <TouchableOpacity
            onPress={() =>
              Alert.alert('Cerrar sesión', '¿Quieres salir de tu cuenta de tienda?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Cerrar sesión', style: 'destructive', onPress: () => logout(navigation) },
              ])
            }
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Cerrar sesión"
          >
            <Ionicons name="log-out-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sellerCard}>
          <Avatar uri={seller.avatar} nombre={seller.nombre} size={52} />
          <View style={{ flex: 1 }}>
            <Text style={styles.sellerName}>{seller.nombre}</Text>
            <Text style={styles.sellerMeta}>{seller.handle} · {seller.ciudad}</Text>
          </View>
          <View style={styles.modeBadge}>
            <Text style={styles.modeBadgeText}>Vendedor</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.85}
          accessibilityRole="button"
          onPress={() => setToast('La publicación de prendas llegará con el backend de Loopin.')}
        >
          <Ionicons name="add-circle-outline" size={20} color={colors.white} />
          <Text style={styles.primaryBtnText}>Subir producto</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Gestiona tu tienda</Text>
        <View style={styles.menu}>
          {SECTIONS.map((item) => (
            <TouchableOpacity
              key={item.route}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(item.route)}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={20} color={colors.greenDeep} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Toast message={toast} onHide={() => setToast('')} icon="information-circle" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  sellerCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.white, borderRadius: 12, padding: spacing.base },
  sellerName: { ...typography.subtitle, color: colors.text },
  sellerMeta: { ...typography.small, color: colors.textMuted, marginTop: 2 },
  modeBadge: { backgroundColor: colors.greenPale, borderRadius: 100, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  modeBadgeText: { ...typography.small, color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  statItem: { width: '47%', flexGrow: 1, backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, gap: 4 },
  statValue: { ...typography.price, fontSize: 22, color: colors.greenDeep },
  statLabel: { ...typography.small, color: colors.textMuted },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.greenDeep, borderRadius: 100, paddingVertical: spacing.md },
  primaryBtnText: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.white },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginTop: spacing.xs },
  menu: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.greenPale, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  menuSub: { ...typography.small, color: colors.textMuted, marginTop: 1 },
});
