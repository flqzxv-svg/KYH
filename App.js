
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import GuideScreen from './screens/GuideScreen';
import PlacesScreen from './screens/PlacesScreen';
import HistoryScreen from './screens/HistoryScreen';
import OfflineScreen from './screens/OfflineScreen';
import PlaceDetailsScreen from './screens/PlaceDetailsScreen';
import FavoritesScreen from './screens/FavoritesScreen';

import ServicesScreen from './screens/ServicesScreen';
import HotelsScreen from './screens/HotelsScreen';
import TicketsScreen from './screens/TicketsScreen';
import PremiumScreen from './screens/PremiumScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  const icons = {
    Home: 'home-outline',
    Map: 'map-outline',
    Guide: 'headset-outline',
    Places: 'compass-outline',
    Services: 'grid-outline',
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#80D4E5',
        tabBarInactiveTintColor: '#8097A8',
        tabBarStyle: {
          backgroundColor: '#071B2C',
          borderTopColor: '#31556A',
          height: 75,
          paddingTop: 8,
          paddingBottom: 12,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={icons[route.name]}
            color={color}
            size={size}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Главная' }}
      />

      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ title: 'Карта' }}
      />

      <Tab.Screen
        name="Guide"
        component={GuideScreen}
        options={{ title: 'Аудиогид' }}
      />

      <Tab.Screen
        name="Places"
        component={PlacesScreen}
        options={{ title: 'Места' }}
      />

      <Tab.Screen
        name="Services"
        component={ServicesScreen}
        options={{ title: 'Услуги' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#071B2C',
          },
          headerTintColor: '#FFFFFF',
          contentStyle: {
            backgroundColor: '#071B2C',
          },
        }}
      >

        <Stack.Screen name="Main"
          component={MainTabs}
          options={{ headerShown: false }} />

        <Stack.Screen name="History"
          component={HistoryScreen}
          options={{ title: 'История и культура' }} />

        <Stack.Screen name="Offline"
          component={OfflineScreen}
          options={{ title: 'Офлайн-режим' }} />

        <Stack.Screen name="PlaceDetails"
          component={PlaceDetailsScreen}
          options={{ title: 'Достопримечательность' }} />

        <Stack.Screen name="Favorites"
          component={FavoritesScreen}
          options={{ title: 'Избранное' }} />

        <Stack.Screen name="Hotels"
          component={HotelsScreen}
          options={{ title: 'Отели и гостиницы' }} />

        <Stack.Screen name="Tickets"
          component={TicketsScreen}
          options={{ title: 'Музеи и билеты' }} />

        <Stack.Screen name="Premium"
          component={PremiumScreen}
          options={{ title: 'Аартык Premium' }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
