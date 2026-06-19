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
import { useSessionStore, SessionRole } from '../../store/useSessionStore';

type Props = NativeStackScreenProps<RootStackParamList, 'LoginForm'>;

interface Errors {
  email?: string;
  password?: string;
}

export function LoginFormScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState<SessionRole>('buyer');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const setRole = useSessionStore((s) => s.setRole);

  function validate(): boolean {
    const next: Errors = {};
    if (!email.trim()) next.email = 'Introduce tu email';
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = 'Email no válido';
    if (!password) next.password = 'Introduce tu contraseña';
    else if (password.length < 6) next.password = 'Mínimo 6 caracteres';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleLogin() {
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
            <Text style={styles.title}>Bienvenida de nuevo</Text>
            <Text style={styles.subtitle}>Inicia sesión para continuar en Loopin.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.segment}>
              {(['buyer', 'seller'] as const).map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[styles.segmentItem, rol === r && styles.segmentItemActive]}
                  onPress={() => setRol(r)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={r === 'buyer' ? 'bag-outline' : 'storefront-outline'}
                    size={16}
                    color={rol === r ? colors.greenDeep : colors.textMuted}
                  />
                  <Text style={[styles.segmentText, rol === r && styles.segmentTextActive]}>
                    {r === 'buyer' ? 'Comprador' : 'Tienda'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Input
              label="Email"
              value={email}
              onChangeText={v => { setEmail(v); setErrors(e => ({ ...e, email: undefined })); }}
              error={errors.email}
              placeholder="tu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <Input
              label="Contraseña"
              value={password}
              onChangeText={v => { setPassword(v); setErrors(e => ({ ...e, password: undefined })); }}
              error={errors.password}
              placeholder="••••••••"
              secure
              autoComplete="password"
            />
            <TouchableOpacity style={styles.forgot}>
              <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actions}>
            <Button label="Iniciar sesión" onPress={handleLogin} loading={loading} />
            <View style={styles.registerRow}>
              <Text style={styles.registerText}>¿No tienes cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.replace('Register')}>
                <Text style={styles.registerLink}>Regístrate</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.greenWash,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    gap: 4,
  },
  segmentItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  segmentItemActive: {
    backgroundColor: colors.white,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  segmentText: {
    ...typography.body,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.textMuted,
  },
  segmentTextActive: {
    color: colors.greenDeep,
  },
  forgot: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    ...typography.small,
    color: colors.greenBrand,
    fontFamily: 'DMSans_600SemiBold',
  },
  actions: {
    gap: spacing.base,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    ...typography.body,
    color: colors.textMuted,
  },
  registerLink: {
    ...typography.body,
    color: colors.greenBrand,
    fontFamily: 'DMSans_600SemiBold',
  },
});
