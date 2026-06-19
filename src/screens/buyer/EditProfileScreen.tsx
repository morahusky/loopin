import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { useUserStore } from '../../store/useUserStore';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<AppStackParamList, 'EditProfile'>;

export function EditProfileScreen({ navigation }: Props) {
  const user = useUserStore((s) => s.user);
  const updateUser = useUserStore((s) => s.updateUser);

  const [nombre, setNombre] = useState(user.nombre);
  const [handle, setHandle] = useState(user.handle);
  const [ciudad, setCiudad] = useState(user.ciudad);

  const puedeGuardar = nombre.trim() && handle.trim() && ciudad.trim();

  function handleSave() {
    if (!puedeGuardar) return;
    let h = handle.trim();
    if (!h.startsWith('@')) h = `@${h}`;
    updateUser({ nombre: nombre.trim(), handle: h, ciudad: ciudad.trim() });
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Editar perfil" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.avatarWrap}>
          <Avatar uri={user.avatar} nombre={nombre || user.nombre} size={88} />
          <Text style={styles.avatarHint}>La foto de perfil llegará en una próxima versión</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput style={styles.input} value={nombre} onChangeText={setNombre} placeholder="Tu nombre" placeholderTextColor={colors.textMuted} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Usuario</Text>
          <TextInput style={styles.input} value={handle} onChangeText={setHandle} autoCapitalize="none" placeholder="@usuario" placeholderTextColor={colors.textMuted} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Ciudad</Text>
          <TextInput style={styles.input} value={ciudad} onChangeText={setCiudad} placeholder="Tu ciudad" placeholderTextColor={colors.textMuted} />
        </View>

        <View style={styles.actions}>
          <Button label="Guardar cambios" onPress={handleSave} disabled={!puedeGuardar} />
          <Button label="Cancelar" variant="ghost" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.base },
  avatarWrap: { alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatarHint: { ...typography.small, color: colors.textMuted, textAlign: 'center' },
  field: { gap: spacing.xs },
  label: { ...typography.small, color: colors.textMuted },
  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  actions: { gap: spacing.xs, marginTop: spacing.sm },
});
