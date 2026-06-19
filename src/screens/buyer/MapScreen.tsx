import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Linking, Platform, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Button } from '../../components/Button';
import { Avatar } from '../../components/Avatar';
import { MapPin } from '../../components/MapPin';
import { NetworkImage } from '../../components/NetworkImage';
import { users, userLocation } from '../../data/users';
import { products } from '../../data/products';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<AppStackParamList, 'Map'>;

// Metadatos (mock) por vendedor para la tarjeta inferior.
const sellerMeta: Record<string, { distancia: string; tagline: string }> = {
  u2: { distancia: '0,2 km', tagline: 'Moda sostenible' },
  u3: { distancia: '1,4 km', tagline: 'Retales y telas' },
  u4: { distancia: '2,1 km', tagline: 'Telas naturales' },
  u5: { distancia: '3,0 km', tagline: 'Upcycling' },
};

export function MapScreen({ navigation }: Props) {
  const sellers = users.filter(
    (u) => u.rol === 'seller' && u.lat != null && u.lng != null && sellerMeta[u.id]
  );
  const [selectedId, setSelectedId] = useState(sellers[0]?.id);

  const selected = sellers.find((s) => s.id === selectedId);
  const selectedMeta = selected ? sellerMeta[selected.id] : undefined;
  const sellerProducts = products.filter((p) => p.vendedorId === selectedId);

  // Aparición sutil de la tarjeta inferior cada vez que cambia el vendedor.
  const cardAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    cardAnim.setValue(0);
    Animated.timing(cardAnim, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [selectedId]);

  // Abre la app de mapas nativa (Apple Maps / Google Maps) con indicaciones
  // hacia la tienda. Usa el esquema nativo y, si no está disponible, recurre
  // a la URL web universal de Google Maps.
  async function comoLlegar() {
    if (!selected?.lat || !selected?.lng) return;
    const destino = `${selected.lat},${selected.lng}`;
    const etiqueta = encodeURIComponent(selected.nombre);
    // Enlace universal por plataforma: abre la app nativa de forma fiable.
    const webUrl =
      Platform.select({
        ios: `https://maps.apple.com/?daddr=${destino}&q=${etiqueta}`,
        default: `https://www.google.com/maps/dir/?api=1&destination=${destino}`,
      }) ?? `https://www.google.com/maps/dir/?api=1&destination=${destino}`;
    // Esquema nativo: lanza directamente la navegación si la app está disponible.
    const nativeUrl =
      Platform.select({
        ios: `maps://?daddr=${destino}&q=${etiqueta}`,
        android: `google.navigation:q=${destino}`,
      }) ?? webUrl;
    try {
      const soportado = await Linking.canOpenURL(nativeUrl);
      await Linking.openURL(soportado ? nativeUrl : webUrl);
    } catch {
      Alert.alert('No se pudo abrir el mapa', 'Necesitas una app de mapas instalada para ver las indicaciones.');
    }
  }

  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: userLocation.lat,
          longitude: userLocation.lng,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Ubicación del usuario */}
        <Marker
          coordinate={{ latitude: userLocation.lat, longitude: userLocation.lng }}
          anchor={{ x: 0.5, y: 0.5 }}
        >
          <View style={styles.userDot}>
            <View style={styles.userDotInner} />
          </View>
        </Marker>

        {/* Vendedores */}
        {sellers.map((s) => {
          const count = products.filter((p) => p.vendedorId === s.id).length;
          const isActive = s.id === selectedId;
          return (
            <Marker
              key={s.id}
              coordinate={{ latitude: s.lat!, longitude: s.lng! }}
              anchor={{ x: 0.5, y: 1 }}
              onPress={() => setSelectedId(s.id)}
              tracksViewChanges={isActive}
            >
              <MapPin count={count} active={isActive} />
            </Marker>
          );
        })}
      </MapView>

      <SafeAreaView edges={['top']} style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconBtn}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Mapa</Text>
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Filtros"
        >
          <Ionicons name="options-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </SafeAreaView>

      {selected && selectedMeta && (
        <Animated.View
          style={[
            styles.bottomCardWrap,
            { opacity: cardAnim, transform: [{ translateY: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] },
          ]}
        >
          <SafeAreaView edges={['bottom']} style={styles.bottomCard}>
            <View style={styles.sellerRow}>
            <Avatar uri={selected.avatar} nombre={selected.nombre} size={48} />
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>{selected.nombre}</Text>
              <Text style={styles.sellerTagline}>{selectedMeta.tagline}</Text>
              <Text style={styles.sellerCity}>
                {selectedMeta.distancia} · {selected.ciudad}
              </Text>
            </View>
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color={colors.greenBrand} />
              <Text style={styles.ratingText}>{selected.valoracion.toFixed(1)}</Text>
            </View>
          </View>

          {sellerProducts.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbRow}
            >
              {sellerProducts.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('ProductDetail', { productId: p.id })}
                  accessibilityRole="imagebutton"
                  accessibilityLabel={`Ver ${p.nombre}`}
                >
                  <NetworkImage uri={p.imagenes[0]} style={styles.thumb} iconSize={18} />
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

            <Button label="Cómo llegar" onPress={comoLlegar} />
          </SafeAreaView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  userDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.userLocation + '33',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDotInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.userLocation,
    borderWidth: 2,
    borderColor: colors.white,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: { ...typography.subtitle, color: colors.text, flex: 1, textAlign: 'center' },
  bottomCardWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  bottomCard: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    gap: spacing.base,
    shadowColor: colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  sellerInfo: { flex: 1 },
  sellerName: { ...typography.subtitle, color: colors.text },
  sellerTagline: { ...typography.small, color: colors.greenBrand, fontFamily: 'DMSans_600SemiBold' },
  sellerCity: { ...typography.small, color: colors.textMuted },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingText: { ...typography.small, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  thumbRow: { gap: spacing.sm },
  thumb: { width: 64, height: 64, borderRadius: 10, backgroundColor: colors.greenPale },
});
