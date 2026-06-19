import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { orders } from '../../data/orders';
import { products } from '../../data/products';
import { useUserStore } from '../../store/useUserStore';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<AppStackParamList, 'Wallet'>;

// Saldo de crédito Loopin (mock). En fase backend vendría de la cartera real.
const SALDO_LOOPIN = 12.5;

function eur(n: number) {
  return `${n.toFixed(2).replace('.', ',')} €`;
}

export function WalletScreen({ navigation }: Props) {
  const user = useUserStore((s) => s.user);
  const misPedidos = orders
    .filter((o) => o.compradorId === user.id && o.estado !== 'cancelado')
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  const ahorroTotal = misPedidos.reduce((sum, o) => {
    const p = products.find((x) => x.id === o.productoId);
    return sum + (p ? p.precioOriginal - p.precio : 0);
  }, 0);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Mi cartera" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo Loopin</Text>
          <Text style={styles.balanceValue}>{eur(SALDO_LOOPIN)}</Text>
          <Text style={styles.balanceSub}>Disponible para tus próximas compras</Text>
        </View>

        <View style={styles.savingCard}>
          <Ionicons name="leaf-outline" size={22} color={colors.greenBrand} />
          <View style={{ flex: 1 }}>
            <Text style={styles.savingValue}>{eur(ahorroTotal)}</Text>
            <Text style={styles.savingLabel}>Ahorrado comprando de segunda mano</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Movimientos</Text>
        {misPedidos.length === 0 ? (
          <Text style={styles.emptyText}>Todavía no hay movimientos.</Text>
        ) : (
          <View style={styles.list}>
            {misPedidos.map((o) => {
              const p = products.find((x) => x.id === o.productoId);
              return (
                <View key={o.id} style={styles.movement}>
                  <View style={styles.movIcon}>
                    <Ionicons name="bag-handle-outline" size={18} color={colors.greenDeep} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.movName} numberOfLines={1}>{p?.nombre ?? 'Compra'}</Text>
                    <Text style={styles.movDate}>
                      {new Date(o.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                    </Text>
                  </View>
                  <Text style={styles.movAmount}>-{eur(o.total)}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  balanceCard: { backgroundColor: colors.greenDeep, borderRadius: 12, padding: spacing.lg, gap: spacing.xs },
  balanceLabel: { ...typography.small, color: colors.greenLight },
  balanceValue: { ...typography.price, fontSize: 32, color: colors.white },
  balanceSub: { ...typography.small, color: colors.greenLight },
  savingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.base,
  },
  savingValue: { ...typography.subtitle, color: colors.text },
  savingLabel: { ...typography.small, color: colors.textMuted },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginTop: spacing.sm },
  list: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  movement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  movIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  movName: { ...typography.body, color: colors.text },
  movDate: { ...typography.small, color: colors.textMuted },
  movAmount: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  emptyText: { ...typography.body, color: colors.textMuted },
});
