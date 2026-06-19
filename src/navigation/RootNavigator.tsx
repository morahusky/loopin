import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { LoginFormScreen } from '../screens/auth/LoginFormScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { BuyerTabs } from './BuyerTabs';
import { ProductDetailScreen } from '../screens/buyer/ProductDetailScreen';
import { CartScreen } from '../screens/buyer/CartScreen';
import { MapScreen } from '../screens/buyer/MapScreen';
import { ChatScreen } from '../screens/messages/ChatScreen';
import { FavoritesScreen } from '../screens/buyer/FavoritesScreen';
import { OrdersScreen } from '../screens/buyer/OrdersScreen';
import { WalletScreen } from '../screens/buyer/WalletScreen';
import { AlertsScreen } from '../screens/buyer/AlertsScreen';
import { AddressesScreen } from '../screens/buyer/AddressesScreen';
import { EditProfileScreen } from '../screens/buyer/EditProfileScreen';
import { SellerDashboardScreen } from '../screens/seller/SellerDashboardScreen';
import { SellerProductsScreen } from '../screens/seller/SellerProductsScreen';
import { SellerWalletScreen } from '../screens/seller/SellerWalletScreen';
import { SellerOrdersScreen } from '../screens/seller/SellerOrdersScreen';
import { SellerStatsScreen } from '../screens/seller/SellerStatsScreen';
import { SellerSettingsScreen } from '../screens/seller/SellerSettingsScreen';
import { useSessionStore } from '../store/useSessionStore';

export type RootStackParamList = {
  Login: undefined;
  LoginForm: undefined;
  Register: undefined;
  App: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: string };
  Cart: undefined;
  Map: undefined;
  Chat: { conversationId: string };
  Favorites: undefined;
  Orders: undefined;
  Wallet: undefined;
  Alerts: undefined;
  Addresses: undefined;
  EditProfile: undefined;
  SellerDashboard: undefined;
  SellerProducts: undefined;
  SellerWallet: undefined;
  SellerOrders: undefined;
  SellerStats: undefined;
  SellerSettings: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

function AppNavigator() {
  // La sesión decide dónde aterriza la app: el vendedor (tienda) entra
  // directamente a su panel; el comprador, a las pestañas habituales.
  const role = useSessionStore((s) => s.role);
  return (
    <AppStack.Navigator
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      initialRouteName={role === 'seller' ? 'SellerDashboard' : 'MainTabs'}
    >
      <AppStack.Screen name="MainTabs" component={BuyerTabs} />
      <AppStack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <AppStack.Screen name="Cart" component={CartScreen} />
      <AppStack.Screen name="Map" component={MapScreen} />
      <AppStack.Screen name="Chat" component={ChatScreen} />
      <AppStack.Screen name="Favorites" component={FavoritesScreen} />
      <AppStack.Screen name="Orders" component={OrdersScreen} />
      <AppStack.Screen name="Wallet" component={WalletScreen} />
      <AppStack.Screen name="Alerts" component={AlertsScreen} />
      <AppStack.Screen name="Addresses" component={AddressesScreen} />
      <AppStack.Screen name="EditProfile" component={EditProfileScreen} />
      <AppStack.Screen name="SellerDashboard" component={SellerDashboardScreen} />
      <AppStack.Screen name="SellerProducts" component={SellerProductsScreen} />
      <AppStack.Screen name="SellerWallet" component={SellerWalletScreen} />
      <AppStack.Screen name="SellerOrders" component={SellerOrdersScreen} />
      <AppStack.Screen name="SellerStats" component={SellerStatsScreen} />
      <AppStack.Screen name="SellerSettings" component={SellerSettingsScreen} />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="LoginForm" component={LoginFormScreen} />
      <RootStack.Screen name="Register" component={RegisterScreen} />
      <RootStack.Screen name="App" component={AppNavigator} />
    </RootStack.Navigator>
  );
}
