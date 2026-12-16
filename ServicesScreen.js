
import React from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ServicesScreen({ navigation }) {
  const services = [
    {
      title: 'Отели и гостиницы',
      description: 'Найти место для проживания',
      icon: 'bed-outline',
      screen: 'Hotels',
      color: '#80D4E5',
    },
    {
      title: 'Музеи и билеты',
      description: 'Посещение культурных объектов',
      icon: 'ticket-outline',
      screen: 'Tickets',
      color: '#80D4E5',
    },
    {
      title: 'Аартык Premium',
      description: 'Расширенные возможности',
      icon: 'diamond-outline',
      screen: 'Premium',
      color: '#FFD780',
    },
    {
      title: 'Офлайн-режим',
      description: 'Путешествия без интернета',
      icon: 'cloud-offline-outline',
      screen: 'Offline',
      color: '#80D4E5',
    },
    {
      title: 'Избранное',
      description: 'Ваши сохранённые места',
      icon: 'heart-outline',
      screen: 'Favorites',
      color: '#FF607A',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        <Text style={styles.heading}>Услуги</Text>

        <Text style={styles.subtitle}>
          Всё необходимое для путешествия
        </Text>

        {services.map(service => (
          <TouchableOpacity
            key={service.screen}
            style={styles.card}
            onPress={() =>
              navigation.navigate(service.screen)
            }
          >
            <View style={styles.iconBox}>
              <Ionicons
                name={service.icon}
                size={32}
                color={service.color}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>
                {service.title}
              </Text>

              <Text style={styles.subtitle}>
                {service.description}
              </Text>
            </View>

            <Ionicons name="chevron-forward"
              size={22} color="#9CCEDB" />

          </TouchableOpacity>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071B2C',
    padding: 18,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 15,
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 14,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#103B50',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginVertical: 8,
  },
  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: '#071B2C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
