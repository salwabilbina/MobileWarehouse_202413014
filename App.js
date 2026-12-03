import React from 'react';

import {
  Text,
} from 'react-native';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import TransactionScreen from './screens/TransactionScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            height: 70,
            paddingTop: 2,
            paddingBottom: 10,
            backgroundColor: '#ffffff',
            borderTopColor: '#ece8fb',
          },

          tabBarActiveTintColor: '#6d5bd0',
          tabBarInactiveTintColor: '#a9a6c4',

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
        }}
      >

        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                🏠
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Barang"
          component={ProductScreen}
          options={{
            tabBarLabel: 'Barang',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                📦
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Transaksi"
          component={TransactionScreen}
          options={{
            tabBarLabel: 'Transaksi',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                🔄
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Profil"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Profil',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>
                👤
              </Text>
            ),
          }}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}