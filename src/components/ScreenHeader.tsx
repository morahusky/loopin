import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  backgroundColor?: string;
}

// Cabecera única para las pantallas del stack: gestiona la SafeArea superior,
// la flecha de retroceso opcional, el título centrado y una acción a la derecha.
export function ScreenHeader({ title, onBack, right, backgroundColor }: ScreenHeaderProps) {
  return (
    <SafeAreaView edges={['top']} style={backgroundColor ? { backgroundColor } : undefined}>
      <View style={styles.header}>
        <View style={styles.side}>
          {onBack && (
            <TouchableOpacity
              onPress={onBack}
              hitSlop={8}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Volver"
            >
              <Ionicons name="arrow-back" size={22} color={colors.text} />
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={[styles.side, styles.sideRight]}>{right}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  side: { flex: 1, justifyContent: 'center' } as ViewStyle,
  sideRight: { alignItems: 'flex-end' },
  title: { ...typography.subtitle, color: colors.text, textAlign: 'center' },
});
