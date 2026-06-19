import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { getUserById } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Button } from '../../components/Button';
import { ScreenHeader } from '../../components/ScreenHeader';
import { EmptyState } from '../../components/EmptyState';
import { Toast } from '../../components/Toast';
import { NetworkImage } from '../../components/NetworkImage';
import { useAppStore } from '../../store/useAppStore';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'Cart'>;

export function CartScreen({ navigation }: Props) {
  const carrito = useAppStore((s) => s.carrito);
  const incrementarCantidad = useAppStore((s) => s.incrementarCantidad);
  const decrementarCantidad = useAppStore((s) => s.decrementarCantidad);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const vaciarCarrito = useAppStore((s) => s.vaciarCarrito);

  const items = carrito
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) }))
    .filter((i) => i.product);

  const subtotal = items.reduce((sum, i) => sum + i.product!.precio * i.cantidad, 0);
  const envio = 0;
  const total = subtotal + envio;

  const [toast, setToast] = useState('');

  function handleCheckout() {
    if (items.length === 0) return;
    setToast('¡Compra realizada! Te avisaremos cuando esté lista para recoger.');
    vaciarCarrito();
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Mi carrito" onBack={() => navigation.goBack()} />

      {items.length === 0 ? (
        <EmptyState
          icon="cart-outline"
          title="Tu carrito está vacío"
          text="Descubre prendas con una segunda vida cerca de ti."
          fullScreen
        >
          <Button label="Explorar productos" onPress={() => navigation.goBack()} />
        </EmptyState>
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {items.map(({ product, cantidad }) => {
              const seller = getUserById(product!.vendedorId);
              return (
                <View key={product!.id} style={styles.item}>
                  <NetworkImage uri={product!.imagenes[0]} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName} numberOfLines={2}>
                      {product!.nombre}
                    </Text>
                    {seller && <Text style={styles.itemSeller}>{seller.nombre}</Text>}
                    <Text style={styles.itemPrice}>
                      {product!.precio.toFixed(2).replace('.', ',')} €
                    </Text>
                  </View>
                  <View style={styles.itemRight}>
                    <TouchableOpacity
                      onPress={() => removeFromCart(product!.id)}
                      hitSlop={8}
                      activeOpacity={0.7}
                      accessibilityRole="button"
                      accessibilityLabel="Quitar del carrito"
                    >
                      <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                    <View style={styles.qtyControl}>
                      <TouchableOpacity
                        onPress={() => decrementarCantidad(product!.id)}
                        hitSlop={8}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel="Restar una unidad"
                      >
                        <Ionicons name="remove-circle-outline" size={24} color={colors.greenDeep} />
                      </TouchableOpacity>
                      <Text style={styles.qty}>{cantidad}</Text>
                      <TouchableOpacity
                        onPress={() => incrementarCantidad(product!.id)}
                        hitSlop={8}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel="Sumar una unidad"
                      >
                        <Ionicons name="add-circle-outline" size={24} color={colors.greenDeep} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{subtotal.toFixed(2).replace('.', ',')} €</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Envío</Text>
                <Text style={styles.summaryValue}>A recoger en tienda</Text>
              </View>
              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{total.toFixed(2).replace('.', ',')} €</Text>
              </View>
            </View>
          </ScrollView>

          <SafeAreaView edges={['bottom']} style={styles.footer}>
            <Button label="Finalizar compra" onPress={handleCheckout} />
            <Button label="Seguir comprando" variant="ghost" onPress={() => navigation.goBack()} />
          </SafeAreaView>
        </>
      )}

      <Toast message={toast} onHide={() => setToast('')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.base, gap: spacing.md },
  item: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemImage: { width: 70, height: 70, borderRadius: 10, backgroundColor: colors.greenPale },
  itemInfo: { flex: 1, gap: 4 },
  itemName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  itemSeller: { ...typography.small, color: colors.textMuted },
  itemPrice: { ...typography.subtitle, color: colors.text },
  itemRight: { justifyContent: 'space-between', alignItems: 'flex-end' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  qty: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text, minWidth: 18, textAlign: 'center' },
  summary: {
    marginTop: spacing.base,
    gap: spacing.sm,
    padding: spacing.base,
    backgroundColor: colors.greenWash,
    borderRadius: 12,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { ...typography.body, color: colors.textMuted },
  summaryValue: { ...typography.body, color: colors.text },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.xs },
  totalLabel: { ...typography.subtitle, color: colors.text },
  totalValue: { ...typography.subtitle, color: colors.greenDeep },
  footer: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
    gap: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
