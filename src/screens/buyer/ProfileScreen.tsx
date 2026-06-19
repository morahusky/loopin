import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../../navigation/RootNavigator';
import { useUserStore } from '../../store/useUserStore';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { Avatar } from '../../components/Avatar';
import { Ionicons } from '@expo/vector-icons';

type Nav = NativeStackNavigationProp<AppStackParamList>;

type MenuRoute = 'Favorites' | 'Orders' | 'Wallet' | 'Alerts' | 'Addresses';

const MENU_ITEMS: { label: string; icon: keyof typeof Ionicons.glyphMap; route: MenuRoute }[] = [
  { label: 'Favoritos', icon: 'heart-outline', route: 'Favorites' },
  { label: 'Mis pedidos', icon: 'bag-outline', route: 'Orders' },
  { label: 'Mi cartera', icon: 'wallet-outline', route: 'Wallet' },
  { label: 'Alertas', icon: 'notifications-outline', route: 'Alerts' },
  { label: 'Direcciones', icon: 'location-outline', route: 'Addresses' },
];

export function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const user = useUserStore((s) => s.user);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Mi perfil</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Alerts')}
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Alertas"
          >
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('EditProfile')}
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Ajustes"
          >
            <Ionicons name="settings-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.userCard}>
          <Avatar uri={user.avatar} nombre={user.nombre} size={64} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.nombre}</Text>
            <Text style={styles.userHandle}>{user.handle}</Text>
            <Text style={styles.userCity}>{user.ciudad} · Compradora</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('EditProfile')}
            hitSlop={8}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Editar perfil"
          >
            <Ionicons name="create-outline" size={22} color={colors.greenBrand} />
          </TouchableOpacity>
        </View>

        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Impacto generado</Text>
          <Text style={styles.impactValue}>{user.impacto}</Text>
          <Text style={styles.impactSub}>Productos salvados del desperdicio</Text>
        </View>

        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.7}
            >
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
  menu: { backgroundColor: colors.white, borderRadius: 12, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuLabel: { ...typography.body, color: colors.text },
});
