import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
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

type Props = NativeStackScreenProps<AppStackParamList, 'Alerts'>;

type IconName = keyof typeof Ionicons.glyphMap;

interface Alerta {
  id: string;
  icon: IconName;
  titulo: string;
  texto: string;
  fecha: string;
  productId?: string;
}

const ESTADO_TEXTO: Record<string, string> = {
  enviado: 'va de camino. Te avisaremos cuando llegue.',
  entregado: 'se ha entregado. ¡Disfrútalo!',
  confirmado: 'ha sido confirmado por el vendedor.',
  pendiente: 'está pendiente de confirmación.',
  cancelado: 'ha sido cancelado.',
};

export function AlertsScreen({ navigation }: Props) {
  const user = useUserStore((s) => s.user);

  // Alertas derivadas de los pedidos del comprador + un par de avisos mock.
  const alertasPedidos: Alerta[] = orders
    .filter((o) => o.compradorId === user.id)
    .map((o) => {
      const p = products.find((x) => x.id === o.productoId);
      return {
        id: `a-${o.id}`,
        icon: 'cube-outline' as IconName,
        titulo: 'Estado de pedido',
        texto: `Tu pedido «${p?.nombre ?? 'producto'}» ${ESTADO_TEXTO[o.estado]}`,
        fecha: o.fecha,
        productId: p?.id,
      };
    });

  const alertasMock: Alerta[] = [
    {
      id: 'a-drop',
      icon: 'pricetag-outline',
      titulo: 'Bajada de precio',
      texto: 'Una prenda que guardaste en favoritos ahora tiene un 40% de descuento.',
      fecha: '2026-06-18',
    },
    {
      id: 'a-near',
      icon: 'location-outline',
      titulo: 'Novedad cerca de ti',
      texto: `Un nuevo vendedor de moda sostenible ha llegado a ${user.ciudad}.`,
      fecha: '2026-06-15',
    },
  ];

  const alertas = [...alertasPedidos, ...alertasMock].sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <View style={styles.container}>
      <ScreenHeader title="Alertas" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {alertas.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={styles.card}
            activeOpacity={a.productId ? 0.9 : 1}
            onPress={() =>
              a.productId && navigation.navigate('ProductDetail', { productId: a.productId })
            }
          >
            <View style={styles.icon}>
              <Ionicons name={a.icon} size={20} color={colors.greenDeep} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{a.titulo}</Text>
              <Text style={styles.cardText}>{a.texto}</Text>
              <Text style={styles.cardDate}>
                {new Date(a.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    padding: spacing.base,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  cardText: { ...typography.small, color: colors.textMuted, marginTop: 2 },
  cardDate: { ...typography.small, color: colors.greenBrand, marginTop: spacing.xs },
});
