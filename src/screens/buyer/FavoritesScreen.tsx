import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { useAppStore } from '../../store/useAppStore';
import { ProductCard } from '../../components/ProductCard';
import { ScreenHeader } from '../../components/ScreenHeader';
import { EmptyState } from '../../components/EmptyState';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<AppStackParamList, 'Favorites'>;

export function FavoritesScreen({ navigation }: Props) {
  const favoritos = useAppStore((s) => s.favoritos);
  const favProducts = products.filter((p) => favoritos.includes(p.id));

  return (
    <View style={styles.container}>
      <ScreenHeader title="Favoritos" onBack={() => navigation.goBack()} />

      {favProducts.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Aún no tienes favoritos"
          text="Toca el corazón en cualquier prenda para guardarla aquí."
          fullScreen
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.grid}>
            {favProducts.map((product) => (
              <View key={product.id} style={styles.cell}>
                <ProductCard
                  product={product}
                  onPress={() => navigation.navigate('ProductDetail', { productId: product.id })}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  cell: { width: '47.5%' },
});
