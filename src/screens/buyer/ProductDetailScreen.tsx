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
import { Badge } from '../../components/Badge';
import { Avatar } from '../../components/Avatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { NetworkImage } from '../../components/NetworkImage';
import { useAppStore } from '../../store/useAppStore';
import { useMessagesStore } from '../../store/useMessagesStore';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const product = products.find((p) => p.id === route.params.productId)!;
  const seller = getUserById(product.vendedorId);

  const favoritos = useAppStore((s) => s.favoritos);
  const toggleFavorito = useAppStore((s) => s.toggleFavorito);
  const addToCart = useAppStore((s) => s.addToCart);
  const carrito = useAppStore((s) => s.carrito);
  const obtenerOCrearConversacion = useMessagesStore((s) => s.obtenerOCrearConversacion);

  const saved = favoritos.includes(product.id);
  const cartCount = carrito.reduce((sum, i) => sum + i.cantidad, 0);

  const [activeImage, setActiveImage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const longDesc = product.descripcion.length > 90;

  function handleAddToCart() {
    addToCart(product.id);
    navigation.navigate('Cart');
  }

  function handleContactarVendedor() {
    if (!seller) return;
    const conversationId = obtenerOCrearConversacion(seller.id);
    navigation.navigate('Chat', { conversationId });
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Detalle del producto"
        onBack={() => navigation.goBack()}
        right={
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Cart')}
              hitSlop={8}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Ver carrito"
            >
              <Ionicons name="cart-outline" size={22} color={colors.text} />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleFavorito(product.id)}
              hitSlop={8}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={saved ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            >
              <Ionicons
                name={saved ? 'heart' : 'heart-outline'}
                size={22}
                color={saved ? colors.danger : colors.text}
              />
            </TouchableOpacity>
          </View>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <NetworkImage uri={product.imagenes[activeImage]} style={styles.image} />

        {product.imagenes.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbRow}
          >
            {product.imagenes.map((uri, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setActiveImage(i)}
                activeOpacity={0.8}
                accessibilityRole="imagebutton"
                accessibilityLabel={`Ver imagen ${i + 1}`}
              >
                <NetworkImage
                  uri={uri}
                  style={[styles.thumb, i === activeImage && styles.thumbActive]}
                  iconSize={16}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={styles.content}>
          <Text style={styles.nombre}>{product.nombre}</Text>

          {seller && (
            <View style={styles.sellerRow}>
              <Avatar uri={seller.avatar} nombre={seller.nombre} size={32} />
              <View style={styles.sellerInfo}>
                <Text style={styles.sellerName}>{seller.nombre}</Text>
                <Text style={styles.sellerCity}>{seller.ciudad}</Text>
              </View>
              <TouchableOpacity
                style={styles.contactBtn}
                onPress={handleContactarVendedor}
                activeOpacity={0.85}
              >
                <Ionicons name="chatbubble-outline" size={16} color={colors.greenBrand} />
                <Text style={styles.contactLabel}>Contactar</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.priceRow}>
            <Text style={styles.precio}>{product.precio.toFixed(2).replace('.', ',')} €</Text>
            <Text style={styles.precioOriginal}>
              {product.precioOriginal.toFixed(2).replace('.', ',')} €
            </Text>
            <Badge label={`-${product.descuento}%`} variant="discount" />
          </View>

          <Text style={styles.stock}>
            Talla {product.talla} · Stock disponible: {product.stock}
          </Text>

          <View style={styles.tags}>
            {product.tags.map((tag) => (
              <Badge key={tag} label={tag} variant="tag" />
            ))}
          </View>

          <View style={styles.descBlock}>
            <Text style={styles.descTitle}>Descripción</Text>
            <Text style={styles.descripcion} numberOfLines={expanded ? undefined : 3}>
              {product.descripcion}
            </Text>
            {longDesc && (
              <TouchableOpacity onPress={() => setExpanded((e) => !e)} hitSlop={6}>
                <Text style={styles.verMas}>{expanded ? 'Ver menos' : 'Ver más'}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <TouchableOpacity style={styles.cta} onPress={handleAddToCart} activeOpacity={0.85}>
          <Ionicons name="cart-outline" size={20} color={colors.white} />
          <Text style={styles.ctaLabel}>Añadir al carrito</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.base },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: colors.greenBrand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: { ...typography.small, fontSize: 10, color: colors.white, fontFamily: 'DMSans_600SemiBold' },
  image: { width: '100%', aspectRatio: 1, backgroundColor: colors.greenPale },
  thumbRow: { gap: spacing.sm, paddingHorizontal: spacing.base, paddingTop: spacing.md },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: colors.greenPale,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: { borderColor: colors.greenBrand },
  content: { padding: spacing.base, gap: spacing.md },
  nombre: { ...typography.title, color: colors.text },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  sellerInfo: { flex: 1 },
  sellerName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  sellerCity: { ...typography.small, color: colors.textMuted },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: colors.greenBrand,
  },
  contactLabel: { ...typography.small, fontFamily: 'DMSans_600SemiBold', color: colors.greenBrand },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  precio: { ...typography.price, color: colors.text },
  precioOriginal: {
    ...typography.body,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  stock: { ...typography.small, color: colors.textMuted },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  descBlock: { gap: spacing.xs },
  descTitle: { ...typography.subtitle, color: colors.text, marginBottom: spacing.xs },
  descripcion: { ...typography.body, color: colors.textMuted, lineHeight: 22 },
  verMas: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.greenBrand, marginTop: spacing.xs },
  footer: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.greenBrand,
    paddingVertical: spacing.md,
    borderRadius: 100,
  },
  ctaLabel: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.white },
});
