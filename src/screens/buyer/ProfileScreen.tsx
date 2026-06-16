import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { currentUser } from '../../data/users';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';

const MENU_ITEMS = [
  { label: 'Favoritos', icon: 'heart-outline' as const },
  { label: 'Mis pedidos', icon: 'bag-outline' as const },
  { label: 'Mi cartera', icon: 'wallet-outline' as const },
  { label: 'Alertas', icon: 'notifications-outline' as const },
  { label: 'Direcciones', icon: 'location-outline' as const },
];

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Mi perfil</Text>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.userCard}>
          <Avatar uri={currentUser.avatar} nombre={currentUser.nombre} size={64} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{currentUser.nombre}</Text>
            <Text style={styles.userHandle}>{currentUser.handle}</Text>
            <Text style={styles.userCity}>{currentUser.ciudad} · Compradora</Text>
          </View>
        </View>
        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Impacto generado</Text>
          <Text style={styles.impactValue}>{currentUser.impacto}</Text>
          <Text style={styles.impactSub}>Productos salvados del desperdicio</Text>
        </View>
        <TouchableOpacity style={styles.sellerBtn} onPress={() => navigation.navigate('SellerDashboard')}>
          <Text style={styles.sellerBtnText}>Mi tienda</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.greenDeep} />
        </TouchableOpacity>
        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <Ionicons name={item.icon} size={20} color={colors.greenDeep} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.sand },
  content: { padding: spacing.base, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  title: { ...typography.title, color: colors.text, flex: 1 },
  userCard: { flexDirection: 'row', gap: spacing.md, backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, alignItems: 'center' },
  userInfo: { flex: 1, gap: 4 },
  userName: { ...typography.subtitle, color: colors.text },
  userHandle: { ...typography.small, color: colors.textMuted },
  userCity: { ...typography.small, color: colors.textMuted },
  impactCard: { backgroundColor: colors.greenDeep, borderRadius: 12, padding: spacing.base, alignItems: 'center', gap: spacing.xs },
  impactTitle: { ...typography.small, color: colors.greenLight },
  impactValue: { ...typography.price, fontSize: 36, color: colors.white },
  impactSub: { ...typography.small, color: colors.greenLight, textAlign: 'center' },
  sellerBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.white, borderRadius: 12, padding: spacing.base, borderWidth: 1.5, borderColor: colors.greenDeep },
  sellerBtnText: { ...typography.subtitle, color: colors.greenDeep },
  menu: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuLabel: { ...typography.body, color: colors.text },
});
