import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Order } from '../data/orders';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const ESTADO_LABEL: Record<Order['estado'], string> = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

interface StatusBadgeProps {
  estado: Order['estado'];
}

// Badge de estado de pedido, compartido por las vistas de comprador y vendedor.
export function StatusBadge({ estado }: StatusBadgeProps) {
  const oscuro = estado === 'entregado';
  return (
    <View style={[styles.badge, styles[estado]]}>
      <Text style={[styles.text, oscuro && styles.textLight]}>{ESTADO_LABEL[estado]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start' },
  pendiente: { backgroundColor: colors.sand, borderWidth: 1, borderColor: colors.border },
  confirmado: { backgroundColor: colors.greenPale },
  enviado: { backgroundColor: colors.greenLight },
  entregado: { backgroundColor: colors.greenDeep },
  cancelado: { backgroundColor: colors.border },
  text: { ...typography.small, color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  textLight: { color: colors.white },
});
