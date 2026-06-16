import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SellerDashboardScreen } from '../screens/seller/SellerDashboardScreen';
import { SellerProductsScreen } from '../screens/seller/SellerProductsScreen';
import { SellerWalletScreen } from '../screens/seller/SellerWalletScreen';

export type SellerStackParamList = {
  SellerDashboard: undefined;
  SellerProducts: undefined;
  SellerWallet: undefined;
};

const Stack = createNativeStackNavigator<SellerStackParamList>();

export function SellerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SellerDashboard" component={SellerDashboardScreen} />
      <Stack.Screen name="SellerProducts" component={SellerProductsScreen} />
      <Stack.Screen name="SellerWallet" component={SellerWalletScreen} />
    </Stack.Navigator>
  );
}
