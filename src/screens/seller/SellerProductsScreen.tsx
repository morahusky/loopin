import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { products } from '../../data/products';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerProducts'>;

const TABS = ['Activos', 'Pendientes', 'Vendidos'] as const;

export function SellerProductsScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<string>('Activos');
  const sellerProducts = products.filter((p) => p.vendedorId === 'u2');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Mis productos</Text>
        <Button label="+ Subir producto" onPress={() => {}} />
      </View>
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tab}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={sellerProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.productRow}>
            <Image source={{ uri: item.imagenes[0] }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.nombre}</Text>
              <Text style={styles.productSub}>{item.talla}</Text>
              <Text style={styles.productPrice}>{item.precio.toFixed(0)},00 €</Text>
            </View>
            <Badge label="Activa" variant="tag" />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.base, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { ...typography.subtitle, color: colors.text, flex: 1, marginLeft: spacing.sm },
  tabs: { flexDirection: 'row', paddingHorizontal: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: { paddingVertical: spacing.md, marginRight: spacing.lg, alignItems: 'center' },
  tabText: { ...typography.body, color: colors.textMuted },
  tabTextActive: { color: colors.greenDeep, fontFamily: 'DMSans_600SemiBold' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: colors.greenDeep, borderRadius: 1 },
  list: { padding: spacing.base },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  productImage: { width: 64, height: 64, borderRadius: 10, backgroundColor: colors.greenPale },
  productInfo: { flex: 1, gap: 2 },
  productName: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  productSub: { ...typography.small, color: colors.textMuted },
  productPrice: { ...typography.body, color: colors.text },
  separator: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
});
