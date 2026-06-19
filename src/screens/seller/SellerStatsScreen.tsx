import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { orders } from '../../data/orders';
import { products } from '../../data/products';
import { getUserById } from '../../data/users';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { SELLER_ID } from './sellerData';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerStats'>;

// Ventas mensuales (mock) para la gráfica de barras.
const VENTAS_MES = [
  { mes: 'Ene', valor: 40 },
  { mes: 'Feb', valor: 75 },
  { mes: 'Mar', valor: 55 },
  { mes: 'Abr', valor: 90 },
  { mes: 'May', valor: 120 },
  { mes: 'Jun', valor: 61 },
];

export function SellerStatsScreen({ navigation }: Props) {
  const seller = getUserById(SELLER_ID)!;
  const sellerOrders = orders.filter((o) => o.vendedorId === SELLER_ID);
  const sellerProducts = products.filter((p) => p.vendedorId === SELLER_ID);
  const ingresos = sellerOrders.reduce((s, o) => s + o.total, 0);
  const ticketMedio = sellerOrders.length ? ingresos / sellerOrders.length : 0;
  const maxVenta = Math.max(...VENTAS_MES.map((m) => m.valor));

  return (
    <View style={styles.container}>
      <ScreenHeader title="Estadísticas" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.chartCard}>
          <Text style={styles.cardTitle}>Ventas por mes (€)</Text>
          <View style={styles.chart}>
            {VENTAS_MES.map((m) => (
              <View key={m.mes} style={styles.barCol}>
                <Text style={styles.barValue}>{m.valor}</Text>
                <View style={[styles.bar, { height: 12 + (m.valor / maxVenta) * 120 }]} />
                <Text style={styles.barLabel}>{m.mes}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{ingresos.toFixed(0)} €</Text>
            <Text style={styles.metricLabel}>Ingresos totales</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{ticketMedio.toFixed(2).replace('.', ',')} €</Text>
            <Text style={styles.metricLabel}>Ticket medio</Text>
          </View>
        </View>
        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{sellerProducts.length}</Text>
            <Text style={styles.metricLabel}>Productos publicados</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricValue}>★ {seller.valoracion}</Text>
            <Text style={styles.metricLabel}>Valoración media</Text>
          </View>
        </View>

        <View style={styles.impactCard}>
          <Ionicons name="leaf-outline" size={24} color={colors.white} />
          <View style={{ flex: 1 }}>
            <Text style={styles.impactValue}>{seller.impacto} prendas</Text>
            <Text style={styles.impactLabel}>salvadas del desperdicio gracias a tu tienda</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  chartCard: { backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, gap: spacing.base },
  cardTitle: { ...typography.subtitle, color: colors.text },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 170 },
  barCol: { flex: 1, alignItems: 'center', gap: spacing.xs },
  bar: { width: 22, borderRadius: 6, backgroundColor: colors.greenBrand },
  barValue: { ...typography.small, fontSize: 10, color: colors.textMuted },
  barLabel: { ...typography.small, color: colors.textMuted },
  metricsRow: { flexDirection: 'row', gap: spacing.md },
  metric: { flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, gap: 4 },
  metricValue: { ...typography.price, fontSize: 22, color: colors.greenDeep },
  metricLabel: { ...typography.small, color: colors.textMuted },
  impactCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.greenDeep, borderRadius: 12, padding: spacing.base, marginTop: spacing.xs },
  impactValue: { ...typography.subtitle, color: colors.white },
  impactLabel: { ...typography.small, color: colors.greenLight, marginTop: 2 },
});
