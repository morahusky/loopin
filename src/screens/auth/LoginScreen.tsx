import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Button } from '../../components/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoSection}>
          <Text style={styles.logo}>loopin</Text>
          <Text style={styles.tagline}>Dale una segunda vida{'\n'}a la moda.</Text>
        </View>
        <View style={styles.actions}>
          <Button label="Iniciar sesión" onPress={() => navigation.navigate('LoginForm')} />
          <Button label="Registrarse" variant="secondary" onPress={() => navigation.navigate('Register')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.sand,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'space-between',
    paddingBottom: spacing.xxxl,
  },
  logoSection: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
  },
  logo: {
    ...typography.logo,
    color: colors.greenDeep,
    fontSize: 48,
  },
  tagline: {
    ...typography.title,
    fontFamily: 'DMSans_300Light',
    color: colors.text,
    fontSize: 28,
    lineHeight: 36,
  },
  actions: {
    gap: spacing.md,
  },
});
