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
import { SellerDashboardScreen } from '../screens/seller/SellerDashboardScreen';
import { SellerProductsScreen } from '../screens/seller/SellerProductsScreen';
import { SellerWalletScreen } from '../screens/seller/SellerWalletScreen';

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
  SellerDashboard: undefined;
  SellerProducts: undefined;
  SellerWallet: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

function AppNavigator() {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen name="MainTabs" component={BuyerTabs} />
      <AppStack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <AppStack.Screen name="Cart" component={CartScreen} />
      <AppStack.Screen name="Map" component={MapScreen} />
      <AppStack.Screen name="Chat" component={ChatScreen} />
      <AppStack.Screen name="SellerDashboard" component={SellerDashboardScreen} />
      <AppStack.Screen name="SellerProducts" component={SellerProductsScreen} />
      <AppStack.Screen name="SellerWallet" component={SellerWalletScreen} />
    </AppStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="LoginForm" component={LoginFormScreen} />
      <RootStack.Screen name="Register" component={RegisterScreen} />
      <RootStack.Screen name="App" component={AppNavigator} />
    </RootStack.Navigator>
  );
}
