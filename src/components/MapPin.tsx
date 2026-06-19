import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

interface MapPinProps {
  count: number;
  active: boolean;
}

// Pin de vendedor en el mapa. Crece con un muelle sutil al seleccionarse.
export function MapPin({ count, active }: MapPinProps) {
  const scale = useRef(new Animated.Value(active ? 1.18 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: active ? 1.18 : 1,
      useNativeDriver: true,
      friction: 6,
      tension: 120,
    }).start();
  }, [active]);

  return (
    <Animated.View style={[styles.wrap, { transform: [{ scale }] }]}>
      <View style={[styles.pin, active && styles.pinActive]}>
        <Text style={styles.pinText}>{count}</Text>
      </View>
      <View style={[styles.tail, active && styles.tailActive]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  pin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greenBrand,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  pinActive: { backgroundColor: colors.greenDeep },
  pinText: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.white },
  tail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.greenBrand,
    marginTop: -2,
  },
  tailActive: { borderTopColor: colors.greenDeep },
});
