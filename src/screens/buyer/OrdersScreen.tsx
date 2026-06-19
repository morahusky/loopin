import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { orders } from '../../data/orders';
import { products } from '../../data/products';
import { getUserById } from '../../data/users';
import { useUserStore } from '../../store/useUserStore';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState } from '../../components/EmptyState';
import { NetworkImage } from '../../components/NetworkImage';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<AppStackParamList, 'Orders'>;

function formatFecha(fecha: string) {
  return new Date(fecha).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function OrdersScreen({ navigation }: Props) {
  const user = useUserStore((s) => s.user);
  const misPedidos = orders
    .filter((o) => o.compradorId === user.id)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <View style={styles.container}>
      <ScreenHeader title="Mis pedidos" onBack={() => navigation.goBack()} />

      {misPedidos.length === 0 ? (
        <EmptyState
          icon="bag-outline"
          title="Todavía no has comprado nada"
          text="Tus pedidos aparecerán aquí cuando hagas tu primera compra."
          fullScreen
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {misPedidos.map((order) => {
            const product = products.find((p) => p.id === order.productoId);
            const seller = getUserById(order.vendedorId);
            return (
              <TouchableOpacity
                key={order.id}
                style={styles.card}
                activeOpacity={product ? 0.9 : 1}
                onPress={() =>
                  product && navigation.navigate('ProductDetail', { productId: product.id })
                }
              >
                {product && <NetworkImage uri={product.imagenes[0]} style={styles.image} />}
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>
                    {product?.nombre ?? 'Producto'}
                  </Text>
                  {seller && <Text style={styles.seller}>{seller.nombre}</Text>}
                  <Text style={styles.fecha}>{formatFecha(order.fecha)}</Text>
                  <View style={styles.bottomRow}>
                    <StatusBadge estado={order.estado} />
                    <Text style={styles.total}>{order.total.toFixed(2).replace('.', ',')} €</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
  },
  image: { width: 72, height: 72, borderRadius: 10, backgroundColor: colors.greenPale },
  info: { flex: 1, gap: 3 },
  name: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  seller: { ...typography.small, color: colors.textMuted },
  fecha: { ...typography.small, color: colors.textMuted },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
  total: { ...typography.subtitle, color: colors.text },
});
