import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'Cart'>;

export function CartScreen({ navigation }: Props) {
  const cartProducts = products.slice(0, 2);
  const [qty, setQty] = useState([1, 1]);

  const subtotal = cartProducts.reduce((sum, p, i) => sum + p.precio * qty[i], 0);
  const envio = 0;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Mi carrito</Text>
          <View style={{ width: 22 }} />
        </View>
      </SafeAreaView>
      <ScrollView contentContainerStyle={styles.content}>
        {cartProducts.map((product, index) => (
          <View key={product.id} style={styles.item}>
            <Image source={{ uri: product.imagenes[0] }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{product.nombre}</Text>
              <Text style={styles.itemSeller}>Costura Creativa</Text>
              <Text style={styles.itemPrice}>{product.precio.toFixed(0)},00 €</Text>
            </View>
            <View style={styles.qtyControl}>
              <TouchableOpacity onPress={() => setQty((q) => q.map((v, i) => (i === index ? Math.max(1, v - 1) : v)))}>
                <Ionicons name="remove-circle-outline" size={22} color={colors.greenDeep} />
              </TouchableOpacity>
              <Text style={styles.qty}>{qty[index]}</Text>
              <TouchableOpacity onPress={() => setQty((q) => q.map((v, i) => (i === index ? v + 1 : v)))}>
                <Ionicons name="add-circle-outline" size={22} color={colors.greenDeep} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{subtotal.toFixed(2)} €</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Envío</Text>
            <Text style={styles.summaryValue}>{envio === 0 ? 'A recoger en tienda' : `${envio} €`}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{(subtotal + envio).toFixed(2)} €</Text>
          </View>
        </View>
      </ScrollView>
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Button label="Finalizar compra" onPress={() => {}} />
        <Button label="Seguir comprando" variant="ghost" onPress={() => navigation.goBack()} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.base, paddingVertical: spacing.md },
  title: { ...typography.subtitle, color: colors.text },
  content: { padding: spacing.base, gap: spacing.md },
  item: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, backgroundColor: colors.white, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  itemImage: { width: 70, height: 70, borderRadius: 10, backgroundColor: colors.greenPale },
  itemInfo: { flex: 1, gap: 4 },
  itemName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  itemSeller: { ...typography.small, color: colors.textMuted },
  itemPrice: { ...typography.subtitle, color: colors.text },
  qtyControl: { flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  qty: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  summary: { marginTop: spacing.base, gap: spacing.sm, padding: spacing.base, backgroundColor: colors.greenWash, borderRadius: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { ...typography.body, color: colors.textMuted },
  summaryValue: { ...typography.body, color: colors.text },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.xs },
  totalLabel: { ...typography.subtitle, color: colors.text },
  totalValue: { ...typography.subtitle, color: colors.greenDeep },
  footer: { paddingHorizontal: spacing.base, paddingTop: spacing.sm, gap: spacing.xs, borderTopWidth: 1, borderTopColor: colors.border },
});
