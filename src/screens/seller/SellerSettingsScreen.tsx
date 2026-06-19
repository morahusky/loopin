import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { logout } from '../../store/useSessionStore';

type Props = NativeStackScreenProps<AppStackParamList, 'SellerSettings'>;

export function SellerSettingsScreen({ navigation }: Props) {
  const [pedidos, setPedidos] = useState(true);
  const [mensajes, setMensajes] = useState(true);
  const [resumen, setResumen] = useState(false);
  const [vacaciones, setVacaciones] = useState(false);

  const trackColor = { false: colors.border, true: colors.greenLight };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Configuración" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Notificaciones</Text>
        <View style={styles.group}>
          <Row label="Pedidos nuevos" sub="Avisarme de cada venta" value={pedidos} onChange={setPedidos} trackColor={trackColor} />
          <Row label="Mensajes" sub="Avisarme de mensajes de compradores" value={mensajes} onChange={setMensajes} trackColor={trackColor} />
          <Row label="Resumen semanal" sub="Recibir un email cada lunes" value={resumen} onChange={setResumen} trackColor={trackColor} last />
        </View>

        <Text style={styles.sectionTitle}>Tienda</Text>
        <View style={styles.group}>
          <Row
            label="Modo vacaciones"
            sub="Oculta tus productos temporalmente"
            value={vacaciones}
            onChange={setVacaciones}
            trackColor={trackColor}
            last
          />
        </View>
        {vacaciones && (
          <Text style={styles.note}>Tu tienda está en pausa: los compradores no verán tus productos.</Text>
        )}

        <TouchableOpacity
          style={styles.logoutBtn}
          activeOpacity={0.7}
          accessibilityRole="button"
          onPress={() =>
            Alert.alert('Cerrar sesión', '¿Quieres salir de tu cuenta de tienda?', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Cerrar sesión', style: 'destructive', onPress: () => logout(navigation) },
            ])
          }
        >
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={styles.logoutBtnText}>Cerrar sesión</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Loopin · versión 0.7 (prototipo)</Text>
      </ScrollView>
    </View>
  );
}

function Row({
  label,
  sub,
  value,
  onChange,
  trackColor,
  last,
}: {
  label: string;
  sub: string;
  value: boolean;
  onChange: (v: boolean) => void;
  trackColor: { false: string; true: string };
  last?: boolean;
}) {
  return (
    <View style={[styles.row, last && styles.rowLast]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={trackColor}
        thumbColor={colors.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.sm },
  sectionTitle: { ...typography.small, color: colors.textMuted, marginTop: spacing.sm, marginLeft: spacing.xs, textTransform: 'uppercase' },
  group: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  rowLast: { borderBottomWidth: 0 },
  rowLabel: { ...typography.body, fontFamily: 'DMSans_600SemiBold', color: colors.text },
  rowSub: { ...typography.small, color: colors.textMuted, marginTop: 2 },
  note: { ...typography.small, color: colors.greenBrand, marginLeft: spacing.xs },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingVertical: spacing.md, marginTop: spacing.base },
  logoutBtnText: { ...typography.body, color: colors.danger, fontFamily: 'DMSans_600SemiBold' },
  version: { ...typography.small, color: colors.textMuted, textAlign: 'center', marginTop: spacing.xs },
});
