import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { useUserStore } from '../../store/useUserStore';
import { Button } from '../../components/Button';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<AppStackParamList, 'Addresses'>;

export function AddressesScreen({ navigation }: Props) {
  const direcciones = useUserStore((s) => s.direcciones);
  const addDireccion = useUserStore((s) => s.addDireccion);
  const removeDireccion = useUserStore((s) => s.removeDireccion);

  const [etiqueta, setEtiqueta] = useState('');
  const [calle, setCalle] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [cp, setCp] = useState('');

  const puedeGuardar = etiqueta.trim() && calle.trim() && ciudad.trim();

  function handleAdd() {
    if (!puedeGuardar) return;
    addDireccion({ etiqueta: etiqueta.trim(), calle: calle.trim(), ciudad: ciudad.trim(), cp: cp.trim() });
    setEtiqueta('');
    setCalle('');
    setCiudad('');
    setCp('');
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Direcciones" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {direcciones.map((d) => (
          <View key={d.id} style={styles.card}>
            <Ionicons name="location-outline" size={20} color={colors.greenDeep} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardEtiqueta}>{d.etiqueta}</Text>
              <Text style={styles.cardText}>{d.calle}</Text>
              <Text style={styles.cardText}>{[d.cp, d.ciudad].filter(Boolean).join(' · ')}</Text>
            </View>
            <TouchableOpacity
              onPress={() => removeDireccion(d.id)}
              hitSlop={8}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`Eliminar dirección ${d.etiqueta}`}
            >
              <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.form}>
          <Text style={styles.formTitle}>Añadir dirección</Text>
          <TextInput style={styles.input} placeholder="Etiqueta (Casa, Trabajo...)" placeholderTextColor={colors.textMuted} value={etiqueta} onChangeText={setEtiqueta} />
          <TextInput style={styles.input} placeholder="Calle y número" placeholderTextColor={colors.textMuted} value={calle} onChangeText={setCalle} />
          <View style={styles.row}>
            <TextInput style={[styles.input, styles.inputCp]} placeholder="C.P." placeholderTextColor={colors.textMuted} value={cp} onChangeText={setCp} keyboardType="number-pad" />
            <TextInput style={[styles.input, { flex: 1 }]} placeholder="Ciudad" placeholderTextColor={colors.textMuted} value={ciudad} onChangeText={setCiudad} />
          </View>
          <Button label="Guardar dirección" onPress={handleAdd} disabled={!puedeGuardar} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.base,
  },
  cardEtiqueta: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  cardText: { ...typography.small, color: colors.textMuted },
  form: { backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, gap: spacing.sm, marginTop: spacing.xs },
  formTitle: { ...typography.subtitle, color: colors.text, marginBottom: spacing.xs },
  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.greenWash,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  row: { flexDirection: 'row', gap: spacing.sm },
  inputCp: { width: 90 },
});
