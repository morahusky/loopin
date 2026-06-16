import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FeedScreen } from '../screens/buyer/FeedScreen';
import { ExploreScreen } from '../screens/buyer/ExploreScreen';
import { MessagesListScreen } from '../screens/messages/MessagesListScreen';
import { ProfileScreen } from '../screens/buyer/ProfileScreen';
import { BottomTabBar } from '../components/BottomTabBar';
import { View } from 'react-native';

export type BuyerTabParamList = {
  Feed: undefined;
  Explore: undefined;
  Upload: undefined;
  Messages: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BuyerTabParamList>();

export function BuyerTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Upload" component={() => <View />} />
      <Tab.Screen name="Messages" component={MessagesListScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
