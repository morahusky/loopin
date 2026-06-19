import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppStackParamList } from '../navigation/RootNavigator';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const TAB_CONFIG: Record<string, { icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  Feed: { icon: 'home-outline', label: 'Inicio' },
  Explore: { icon: 'search-outline', label: 'Explora' },
  Nearby: { icon: 'map', label: '' },
  Messages: { icon: 'chatbubble-outline', label: 'Mensajes' },
  Profile: { icon: 'person-outline', label: 'Mi perfil' },
};

export function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const config = TAB_CONFIG[route.name];
        const isCenter = route.name === 'Nearby';

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (isCenter) {
          // El slot central no abre una pestaña: es un acceso directo al mapa
          // de tiendas cercanas, que vive en el stack padre.
          const openMap = () =>
            navigation.getParent<NativeStackNavigationProp<AppStackParamList>>()?.navigate('Map');
          return (
            <TouchableOpacity
              key={route.key}
              style={styles.centerBtn}
              onPress={openMap}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Mapa de tiendas cercanas"
            >
              <View style={styles.centerCircle}>
                <Ionicons name="map" size={26} color={colors.white} />
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={onPress}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={config.label}
          >
            <Ionicons
              name={isFocused ? (String(config.icon).replace('-outline', '') as keyof typeof Ionicons.glyphMap) : config.icon}
              size={22}
              color={isFocused ? colors.greenDeep : colors.textMuted}
            />
            <Text style={[styles.label, isFocused && styles.labelActive]}>{config.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
    alignItems: 'flex-end',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingBottom: 4,
  },
  centerBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  centerCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.greenDeep,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.greenDeep,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    marginBottom: -4,
  },
  label: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
  },
  labelActive: {
    color: colors.greenDeep,
    fontFamily: 'DMSans_600SemiBold',
  },
});
