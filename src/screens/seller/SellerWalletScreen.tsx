import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { orders } from '../../data/orders';
import { products } from '../../data/products';
import { ScreenHeader } from '../../components/ScreenHeader';
import { Toast } from '../../components/Toast';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { SELLER_ID } from './sellerData';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerWallet'>;

function eur(n: number) {
  return `${n.toFixed(2).replace('.', ',')} €`;
}

export function SellerWalletScreen({ navigation }: Props) {
  const [toast, setToast] = useState('');
  // Movimientos = ventas reales del vendedor + una retirada mock.
  const ventas = orders
    .filter((o) => o.vendedorId === SELLER_ID && o.estado !== 'cancelado')
    .map((o) => {
      const p = products.find((x) => x.id === o.productoId);
      return { id: o.id, label: `Venta · ${p?.nombre ?? 'producto'}`, amount: o.total, fecha: o.fecha, positive: true };
    });

  const retiradas = [{ id: 'w1', label: 'Transferencia bancaria', amount: -36, fecha: '2026-06-07', positive: false }];
  const movimientos = [...ventas, ...retiradas].sort((a, b) => b.fecha.localeCompare(a.fecha));

  const saldo = movimientos.reduce((s, m) => s + m.amount, 0);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Cartera" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo disponible</Text>
          <Text style={styles.balanceValue}>{eur(saldo)}</Text>
          <TouchableOpacity
            style={styles.withdrawBtn}
            activeOpacity={0.85}
            onPress={() => setToast('Las retiradas a tu cuenta bancaria llegarán con el backend de Loopin.')}
          >
            <Text style={styles.withdrawText}>Retirar dinero</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Movimientos</Text>
        <View style={styles.movements}>
          {movimientos.map((m) => (
            <View key={m.id} style={styles.movRow}>
              <View style={[styles.movIcon, m.positive ? styles.movIconIn : styles.movIconOut]}>
                <Ionicons name={m.positive ? 'arrow-down' : 'arrow-up'} size={16} color={m.positive ? colors.greenDeep : colors.textMuted} />
              </View>
              <View style={styles.movInfo}>
                <Text style={styles.movLabel} numberOfLines={1}>{m.label}</Text>
                <Text style={styles.movDate}>
                  {new Date(m.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                </Text>
              </View>
              <Text style={[styles.movAmount, m.positive ? styles.positive : styles.negative]}>
                {m.positive ? '+' : ''}{eur(m.amount)}
              </Text>
            </View>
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
  balanceCard: { backgroundColor: colors.greenDeep, borderRadius: 12, padding: spacing.lg, alignItems: 'center', gap: spacing.md },
  balanceLabel: { ...typography.small, color: colors.greenLight },
  balanceValue: { ...typography.price, fontSize: 38, color: colors.white },
  withdrawBtn: { backgroundColor: colors.white, borderRadius: 100, paddingVertical: spacing.sm, paddingHorizontal: spacing.xl },
  withdrawText: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.greenDeep },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginTop: spacing.xs },
  movements: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  movRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  movIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  movIconIn: { backgroundColor: colors.greenPale },
  movIconOut: { backgroundColor: colors.border },
  movInfo: { flex: 1, gap: 2 },
  movLabel: { ...typography.body, color: colors.text },
  movDate: { ...typography.small, color: colors.textMuted },
  movAmount: { ...typography.subtitle },
  positive: { color: colors.greenBrand },
  negative: { color: colors.textMuted },
});
