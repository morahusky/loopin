import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { users } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const product = products.find((p) => p.id === route.params.productId)!;
  const seller = users.find((u) => u.id === product.vendedorId)!;
  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.imagenes[0] }} style={styles.image} />
          <SafeAreaView edges={['top']} style={styles.headerOverlay}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <Ionicons name="arrow-back" size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="share-outline" size={20} color={colors.text} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>
        <View style={styles.content}>
          <View style={styles.topRow}>
            <Text style={styles.nombre}>{product.nombre}</Text>
            <TouchableOpacity onPress={() => setSaved(!saved)}>
              <Ionicons
                name={saved ? 'heart' : 'heart-outline'}
                size={24}
                color={saved ? '#e85454' : colors.textMuted}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.talla}>{product.talla} · {product.ciudad}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.precio}>{product.precio.toFixed(0)},00 €</Text>
            <Text style={styles.precioOriginal}>{product.precioOriginal.toFixed(0)},00 €</Text>
            <Badge label={`-${product.descuento}%`} variant="discount" />
          </View>
          <View style={styles.sellerRow}>
            <Avatar uri={seller.avatar} nombre={seller.nombre} size={32} />
            <View>
              <Text style={styles.sellerName}>{seller.nombre}</Text>
              <Text style={styles.sellerCity}>{seller.ciudad}</Text>
            </View>
          </View>
          <Text style={styles.sectionTitle}>Stock disponible: {product.stock}</Text>
          <View style={styles.tags}>
            {product.tags.map((tag) => (
              <Badge key={tag} label={tag} variant="tag" />
            ))}
          </View>
          <Text style={styles.descTitle}>Descripción</Text>
          <Text style={styles.descripcion}>{product.descripcion}</Text>
        </View>
      </ScrollView>
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Button label="Añadir al carrito" onPress={() => navigation.navigate('Cart')} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  imageContainer: { position: 'relative' },
  image: { width: '100%', aspectRatio: 1, backgroundColor: colors.greenPale },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: { padding: spacing.base, gap: spacing.md },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  nombre: { ...typography.title, color: colors.text, flex: 1, marginRight: spacing.sm },
  talla: { ...typography.small, color: colors.textMuted },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  precio: { ...typography.price, color: colors.text },
  precioOriginal: { ...typography.body, color: colors.textMuted, textDecorationLine: 'line-through' },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border },
  sellerName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  sellerCity: { ...typography.small, color: colors.textMuted },
  sectionTitle: { ...typography.small, color: colors.textMuted },
  tags: { flexDirection: 'row', gap: spacing.sm },
  descTitle: { ...typography.subtitle, color: colors.text },
  descripcion: { ...typography.body, color: colors.textMuted, lineHeight: 22 },
  footer: { paddingHorizontal: spacing.base, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
});
