import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text?: string;
  // Centra el estado en toda la pantalla (pantallas dedicadas). Si es false se
  // ancla arriba, pensado para usarse dentro de un FlatList vacío.
  fullScreen?: boolean;
  children?: React.ReactNode;
}

// Patrón único icono + título + texto para los estados vacíos.
export function EmptyState({ icon, title, text, fullScreen = false, children }: EmptyStateProps) {
  return (
    <View style={[styles.base, fullScreen && styles.fullScreen]}>
      <Ionicons name={icon} size={56} color={colors.greenLight} />
      <Text style={styles.title}>{title}</Text>
      {text && <Text style={styles.text}>{text}</Text>}
      {children && <View style={styles.action}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
  },
  fullScreen: { flex: 1, justifyContent: 'center', paddingTop: 0 },
  title: { ...typography.title, color: colors.text, marginTop: spacing.sm, textAlign: 'center' },
  text: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  action: { marginTop: spacing.base, alignSelf: 'stretch' },
});
