import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerWallet'>;

const MOVEMENTS = [
  { label: 'Venta Chaqueta lino beige', amount: '+25,00 €', date: 'Hoy', positive: true },
  { label: 'Venta Pack retales algodón', amount: '+9,00 €', date: 'Hoy', positive: true },
  { label: 'Transferencia bancaria', amount: '-36,00 €', date: 'hace 12 días', positive: false },
];

export function SellerWalletScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Mi cartera</Text>
        <TouchableOpacity>
          <Ionicons name="settings-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Saldo disponible</Text>
          <Text style={styles.balanceValue}>45,60 €</Text>
          <Button label="Retirar dinero" onPress={() => {}} variant="secondary" />
        </View>
        <Text style={styles.sectionTitle}>Movimientos recientes</Text>
        <View style={styles.movements}>
          {MOVEMENTS.map((mov, i) => (
            <View key={i} style={styles.movRow}>
              <View style={styles.movInfo}>
                <Text style={styles.movLabel}>{mov.label}</Text>
                <Text style={styles.movDate}>{mov.date}</Text>
              </View>
              <Text style={[styles.movAmount, mov.positive ? styles.positive : styles.negative]}>
                {mov.amount}
              </Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.viewAllBtn}>
          <Text style={styles.viewAllText}>Ver todos</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.base, paddingVertical: spacing.md, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { ...typography.subtitle, color: colors.text },
  content: { padding: spacing.base, gap: spacing.xl },
  balanceCard: { backgroundColor: colors.white, borderRadius: 12, padding: spacing.xl, alignItems: 'center', gap: spacing.md },
  balanceLabel: { ...typography.small, color: colors.textMuted },
  balanceValue: { ...typography.price, fontSize: 40, color: colors.greenDeep },
  sectionTitle: { ...typography.subtitle, color: colors.text },
  movements: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  movRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  movInfo: { flex: 1, gap: 4 },
  movLabel: { ...typography.body, color: colors.text },
  movDate: { ...typography.small, color: colors.textMuted },
  movAmount: { ...typography.subtitle },
  positive: { color: colors.greenBrand },
  negative: { color: '#e85454' },
  viewAllBtn: { alignItems: 'center', paddingVertical: spacing.sm },
  viewAllText: { ...typography.body, color: colors.greenBrand },
});
