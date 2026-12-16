
import React from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, ScrollView
} from 'react-native';
import * as Speech from 'expo-speech';
import { places } from '../data/places';

export default function GuideScreen() {

  const speak = async (text) => {
    await Speech.stop();

    Speech.speak(text, {
      language: 'ru-RU',
      rate: 0.9,
      pitch: 1,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        Аудиоэкскурсии по Якутии
      </Text>

      {places.map(place => (
        <View key={place.id} style={styles.card}>
          <Text style={styles.title}>
            {place.name}
          </Text>

          <Text style={styles.text}>
            {place.description}
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => speak(place.description)}
          >
            <Text style={styles.title}>
              ▶ Прослушать
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => Speech.stop()}
          >
            <Text style={styles.title}>
              ■ Остановить
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0B2538',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#173F53',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    color: '#D5EFF5',
    fontSize: 16,
    marginVertical: 15,
  },
  button: {
    backgroundColor: '#176B87',
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
  },
});
