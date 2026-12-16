
import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getPremium } from '../utils/premium';
import { places } from '../data/places';

export default function OfflineScreen({ navigation }) {
  const [premium, setPremium] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      getPremium().then(value => {
        if (active) setPremium(value);
      }).catch(console.error);

      return () => { active = false; };
    }, [])
  );

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>Офлайн-режим</Text>

      <View style={styles.card}>
        <Ionicons name="cloud-offline-outline"
          size={50} color="#80D4E5" />

        <Text style={styles.title}>
          Бесплатные материалы
        </Text>

        <Text style={styles.text}>
          ✓ Энциклопедия Якутии
        </Text>

        <Text style={styles.text}>
          ✓ Достопримечательности: {places.length}
        </Text>

        <Text style={styles.text}>
          ✓ История и культура
        </Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="diamond-outline"
          size={45} color="#FFD780" />

        <Text style={styles.gold}>
          Premium Offline
        </Text>

        {[
          'Офлайн-карты Якутии',
          'Аудиоэкскурсии',
          'Туристические маршруты'
        ].map(item => (
          <View key={item} style={styles.row}>
            <Ionicons
              name={premium
                ? 'time-outline'
                : 'lock-closed-outline'}
              size={22}
              color="#FFD780"
            />

            <Text style={styles.text}>{item}</Text>
          </View>
        ))}

        {premium ? (
          <Text style={styles.text}>
            Демо-подписка активна.
            Загрузка дополнительных материалов
            пока находится в разработке.
          </Text>
        ) : (
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Premium')}
          >
            <Text style={styles.buttonText}>
              Подключить Premium
            </Text>
          </TouchableOpacity>
        )}
      </View>

    </ScrollView>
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
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#103B50',
    borderRadius: 24,
    padding: 22,
    marginBottom: 20,
    gap: 15,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  text: {
    flexShrink: 1,
    color: '#D5EFF5',
    fontSize: 16,
  },
  gold: {
    color: '#FFD780',
    fontSize: 24,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  button: {
    backgroundColor: '#FFD780',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#071B2C',
    fontWeight: 'bold',
  },
});
