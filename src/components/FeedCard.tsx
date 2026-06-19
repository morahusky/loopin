import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../data/products';
import { getUserById } from '../data/users';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { NetworkImage } from './NetworkImage';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface FeedCardProps {
  product: Product;
  esFavorito: boolean;
  esGuardado: boolean;
  onPress: () => void;
  onDescartar: () => void;
  onFavorito: () => void;
  onGuardar: () => void;
}

export function FeedCard({
  product,
  esFavorito,
  esGuardado,
  onPress,
  onDescartar,
  onFavorito,
  onGuardar,
}: FeedCardProps) {
  const vendedor = getUserById(product.vendedorId);

  return (
    <View style={styles.card}>
      <TouchableOpacity activeOpacity={0.95} onPress={onPress}>
        <View style={styles.imageContainer}>
          <NetworkImage uri={product.imagenes[0]} style={styles.image} iconSize={36} />
          <View style={styles.discountBadge}>
            <Badge label={`-${product.descuento}%`} variant="discount" />
          </View>
          {vendedor && (
            <View style={styles.sellerChip}>
              <Avatar uri={vendedor.avatar} nombre={vendedor.nombre} size={28} />
              <View>
                <Text style={styles.sellerName} numberOfLines={1}>
                  {vendedor.nombre}
                </Text>
                <Text style={styles.sellerCity} numberOfLines={1}>
                  {vendedor.ciudad}
                </Text>
              </View>
            </View>
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.nombre} numberOfLines={1}>
            {product.nombre}
          </Text>
          <Text style={styles.talla}>Talla {product.talla}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.precio}>{product.precio.toFixed(2)} €</Text>
            <Text style={styles.precioOriginal}>{product.precioOriginal.toFixed(2)} €</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={onDescartar}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Descartar prenda"
        >
          <Ionicons name="close" size={24} color={colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnPrimary, esFavorito && styles.actionBtnActive]}
          onPress={onFavorito}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          <Ionicons
            name={esFavorito ? 'heart' : 'heart-outline'}
            size={26}
            color={esFavorito ? colors.white : colors.greenBrand}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={onGuardar}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={esGuardado ? 'Quitar de guardados' : 'Guardar prenda'}
        >
          <Ionicons
            name={esGuardado ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={esGuardado ? colors.greenBrand : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 5,
    backgroundColor: colors.greenPale,
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
  },
  sellerChip: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: 100,
    paddingVertical: 4,
    paddingLeft: 4,
    paddingRight: spacing.md,
    maxWidth: '70%',
  },
  sellerName: {
    ...typography.small,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text,
  },
  sellerCity: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
  },
  info: {
    padding: spacing.base,
  },
  nombre: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: 2,
  },
  talla: {
    ...typography.small,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  precio: {
    ...typography.price,
    color: colors.text,
  },
  precioOriginal: {
    ...typography.body,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    paddingBottom: spacing.base,
    paddingTop: spacing.xs,
  },
  actionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.greenWash,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionBtnPrimary: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  actionBtnActive: {
    backgroundColor: colors.greenBrand,
    borderColor: colors.greenBrand,
  },
});
