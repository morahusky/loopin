import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { useSessionStore } from '../../store/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;
type Role = 'buyer' | 'seller';

interface Errors {
  nombre?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export function RegisterScreen({ navigation }: Props) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [rol, setRol] = useState<Role>('buyer');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const setRole = useSessionStore((s) => s.setRole);

  function clearError(key: keyof Errors) {
    setErrors(e => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Errors = {};
    if (!nombre.trim()) next.nombre = 'Introduce tu nombre';
    if (!email.trim()) next.email = 'Introduce tu email';
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = 'Email no válido';
    if (!password) next.password = 'Introduce una contraseña';
    else if (password.length < 6) next.password = 'Mínimo 6 caracteres';
    if (!confirm) next.confirm = 'Confirma tu contraseña';
    else if (confirm !== password) next.confirm = 'Las contraseñas no coinciden';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleRegister() {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRole(rol);
      navigation.replace('App');
    }, 800);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.logo}>loopin</Text>
            <Text style={styles.title}>Crea tu cuenta</Text>
            <Text style={styles.subtitle}>Únete a la comunidad de moda sostenible.</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Nombre"
              value={nombre}
              onChangeText={v => { setNombre(v); clearError('nombre'); }}
              error={errors.nombre}
              placeholder="Tu nombre"
              autoCapitalize="words"
              autoComplete="name"
            />
            <Input
              label="Email"
              value={email}
              onChangeText={v => { setEmail(v); clearError('email'); }}
              error={errors.email}
              placeholder="tu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <Input
              label="Contraseña"
              value={password}
              onChangeText={v => { setPassword(v); clearError('password'); }}
              error={errors.password}
              placeholder="••••••••"
              secure
              autoComplete="new-password"
            />
            <Input
              label="Confirmar contraseña"
              value={confirm}
              onChangeText={v => { setConfirm(v); clearError('confirm'); }}
              error={errors.confirm}
              placeholder="••••••••"
              secure
              autoComplete="new-password"
            />

            <View style={styles.roleSection}>
              <Text style={styles.roleLabel}>¿Cómo usarás Loopin?</Text>
              <View style={styles.roleRow}>
                <RoleCard
                  active={rol === 'buyer'}
                  icon="bag-outline"
                  title="Comprador"
                  description="Descubre moda sostenible cerca de ti"
                  onPress={() => setRol('buyer')}
                />
                <RoleCard
                  active={rol === 'seller'}
                  icon="storefront-outline"
                  title="Vendedor"
                  description="Vende tus prendas y lotes"
                  onPress={() => setRol('seller')}
                />
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <Button label="Crear cuenta" onPress={handleRegister} loading={loading} />
            <View style={styles.loginRow}>
              <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.replace('LoginForm')}>
                <Text style={styles.loginLink}>Inicia sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

interface RoleCardProps {
  active: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  onPress: () => void;
}

function RoleCard({ active, icon, title, description, onPress }: RoleCardProps) {
  return (
    <TouchableOpacity
      style={[styles.roleCard, active && styles.roleCardActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name={icon} size={24} color={active ? colors.greenBrand : colors.textMuted} />
      <Text style={[styles.roleCardTitle, active && styles.roleCardTitleActive]}>{title}</Text>
      <Text style={styles.roleCardDesc}>{description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.sand,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.base,
    paddingBottom: spacing.xxxl,
    gap: spacing.xxl,
  },
  back: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing.sm,
  },
  header: {
    gap: spacing.sm,
  },
  logo: {
    ...typography.logo,
    color: colors.greenDeep,
    fontSize: 28,
  },
  title: {
    ...typography.title,
    fontSize: 24,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    lineHeight: 22,
  },
  form: {
    gap: spacing.base,
  },
  roleSection: {
    gap: spacing.sm,
  },
  roleLabel: {
    ...typography.body,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text,
  },
  roleRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  roleCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.base,
    gap: spacing.xs,
    alignItems: 'flex-start',
  },
  roleCardActive: {
    borderColor: colors.greenBrand,
    backgroundColor: colors.greenWash,
  },
  roleCardTitle: {
    ...typography.body,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.textMuted,
  },
  roleCardTitleActive: {
    color: colors.greenDeep,
  },
  roleCardDesc: {
    ...typography.small,
    color: colors.textMuted,
    lineHeight: 18,
  },
  actions: {
    gap: spacing.base,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    ...typography.body,
    color: colors.textMuted,
  },
  loginLink: {
    ...typography.body,
    color: colors.greenBrand,
    fontFamily: 'DMSans_600SemiBold',
  },
});
