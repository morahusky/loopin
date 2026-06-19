import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../data/products';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { Badge } from './Badge';
import { NetworkImage } from './NetworkImage';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <NetworkImage uri={product.imagenes[0]} style={styles.image} iconSize={32} />
        <View style={styles.discountBadge}>
          <Badge label={`-${product.descuento}%`} variant="discount" />
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={1}>{product.nombre}</Text>
        <Text style={styles.talla}>{product.talla}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.precio}>{product.precio.toFixed(0)} €</Text>
          <Text style={styles.precioOriginal}>{product.precioOriginal.toFixed(0)} €</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: colors.greenPale,
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  info: {
    padding: spacing.md,
  },
  nombre: {
    ...typography.body,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text,
    marginBottom: 2,
  },
  talla: {
    ...typography.small,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  precio: {
    ...typography.subtitle,
    color: colors.text,
  },
  precioOriginal: {
    ...typography.small,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
});
