import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { users } from '../../data/users';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerDashboard'>;

const DRAWER_ITEMS = [
  { label: 'Inicio', icon: 'home-outline' as const, screen: 'SellerDashboard' as const },
  { label: 'Mis productos', icon: 'shirt-outline' as const, screen: 'SellerProducts' as const },
  { label: 'Pedidos', icon: 'bag-outline' as const, screen: null },
  { label: 'Cartera', icon: 'wallet-outline' as const, screen: 'SellerWallet' as const },
  { label: 'Estadísticas', icon: 'stats-chart-outline' as const, screen: null },
  { label: 'Configuración', icon: 'settings-outline' as const, screen: null },
];

export function SellerDashboardScreen({ navigation }: Props) {
  const seller = users[1];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.drawer}>
        <View style={styles.drawerHeader}>
          <Avatar uri={seller.avatar} nombre={seller.nombre} size={40} />
          <View>
            <Text style={styles.drawerName}>{seller.nombre}</Text>
            <Text style={styles.drawerRole}>Modo vendedor</Text>
          </View>
        </View>
        {DRAWER_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.drawerItem}
            onPress={() => {
              if (item.screen && item.screen !== 'SellerDashboard') {
                navigation.navigate(item.screen as 'SellerProducts' | 'SellerWallet');
              }
            }}
          >
            <Ionicons name={item.icon} size={18} color={colors.greenLight} />
            <Text style={styles.drawerLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.logoutItem} onPress={() => navigation.navigate('MainTabs')}>
          <Ionicons name="log-out-outline" size={18} color={colors.greenLight} />
          <Text style={styles.drawerLabel}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.main}>
        <Text style={styles.pageTitle}>Mi tienda</Text>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>Resumen</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Ventas</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>285,00€</Text>
                <Text style={styles.statLabel}>Ventas totales</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Productos activos</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>73</Text>
                <Text style={styles.statLabel}>Impacto generado</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: colors.white },
  drawer: { width: 200, backgroundColor: colors.greenDeep, paddingTop: spacing.xl, paddingHorizontal: spacing.base, gap: spacing.xs },
  drawerHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xl },
  drawerName: { ...typography.small, fontFamily: 'DMSans_600SemiBold', color: colors.white },
  drawerRole: { ...typography.small, color: colors.greenLight, fontSize: 10 },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  drawerLabel: { ...typography.body, color: colors.white },
  logoutItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, marginTop: 'auto', marginBottom: spacing.xl },
  main: { flex: 1, backgroundColor: colors.sand },
  pageTitle: { ...typography.title, color: colors.text, padding: spacing.base, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  content: { padding: spacing.base },
  statsCard: { backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, gap: spacing.md },
  statsTitle: { ...typography.subtitle, color: colors.text },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  statItem: { width: '45%', gap: 4 },
  statValue: { ...typography.price, color: colors.greenDeep },
  statLabel: { ...typography.small, color: colors.textMuted },
});
