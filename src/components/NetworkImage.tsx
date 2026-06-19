import React, { useState } from 'react';
import { View, Image, StyleSheet, StyleProp, ImageStyle, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

interface NetworkImageProps {
  uri?: string;
  style?: StyleProp<ImageStyle>;
  fallbackIcon?: keyof typeof Ionicons.glyphMap;
  iconSize?: number;
}

// Imagen de red con fondo placeholder coherente mientras carga y un icono de
// reserva si la URL falla o no existe, para no dejar huecos en blanco.
export function NetworkImage({ uri, style, fallbackIcon = 'image-outline', iconSize = 22 }: NetworkImageProps) {
  const [errored, setErrored] = useState(false);

  if (!uri || errored) {
    return (
      <View style={[styles.fallback, style as StyleProp<ViewStyle>]}>
        <Ionicons name={fallbackIcon} size={iconSize} color={colors.greenLight} />
      </View>
    );
  }

  return <Image source={{ uri }} style={style} onError={() => setErrored(true)} />;
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: colors.greenPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
