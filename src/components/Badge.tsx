import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface BadgeProps {
  label: string;
  variant?: 'discount' | 'tag' | 'status';
}

export function Badge({ label, variant = 'tag' }: BadgeProps) {
  return (
    <View style={[styles.base, styles[variant]]}>
      <Text style={[styles.label, variant === 'discount' && styles.labelDiscount]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  discount: {
    backgroundColor: colors.greenDeep,
  },
  tag: {
    backgroundColor: colors.greenPale,
    borderWidth: 1,
    borderColor: colors.border,
  },
  status: {
    backgroundColor: colors.greenLight,
  },
  label: {
    ...typography.small,
    color: colors.greenDeep,
  },
  labelDiscount: {
    color: colors.white,
    fontFamily: 'DMSans_600SemiBold',
  },
});
