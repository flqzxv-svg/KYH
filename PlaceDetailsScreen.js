
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { places } from '../data/places';
import {
  getFavorites,
  toggleFavorite
} from '../utils/favorites';

export default function PlaceDetailsScreen({
  route,
  navigation
}) {
  const place = places.find(
    item => item.id === route.params?.id
  );

  const [favorite, setFavorite] = useState(false);
  const [language, setLanguage] = useState('ru-RU');

  useEffect(() => {
    getFavorites()
      .then(items => setFavorite(items.includes(place?.id)))
      .catch(console.error);

    return () => {
      Speech.stop();
    };
  }, [place?.id]);

  if (!place) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Место не найдено
        </Text>
      </View>
    );
  }

  async function saveFavorite() {
    try {
      setFavorite(await toggleFavorite(place.id));
    } catch {
      Alert.alert('Ошибка', 'Не удалось сохранить место');
    }
  }

  async function playAudio() {
    await Speech.stop();

    const text = language === 'en-US'
      ? place.descriptionEn
      : place.description;

    if (!text) {
      Alert.alert(
        'Аудиогид',
        'Английский перевод пока не добавлен'
      );
      return;
    }

    Speech.speak(text, {
      language,
      rate: 0.9,
    });
  }

  return (
    <ScrollView style={styles.container}>

      {place.image ? (
        <Image source={place.image} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Ionicons name="image-outline"
            size={50} color="#80D4E5" />
        </View>
      )}

      <View style={styles.content}>

        <Text style={styles.category}>
          {place.category}
        </Text>

        <View style={styles.row}>
          <Text style={styles.title}>
            {place.name}
          </Text>

          <TouchableOpacity onPress={saveFavorite}>
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={32}
              color={favorite ? '#FF607A' : '#80D4E5'}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          📍 {place.ulus}
        </Text>

        <Text style={styles.section}>Описание</Text>

        <Text style={styles.description}>
          {place.description}
        </Text>

        <Text style={styles.section}>
          Голосовой гид
        </Text>

        <View style={styles.languages}>
          {[
            ['ru-RU', 'Русский'],
            ['en-US', 'English']
          ].map(([value, label]) => (
            <TouchableOpacity
              key={value}
              onPress={() => setLanguage(value)}
              style={[
                styles.language,
                language === value && styles.active
              ]}
            >
              <Text style={{
                color: language === value
                  ? '#071B2C' : '#FFFFFF'
              }}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={playAudio}
        >
          <Ionicons name="play-circle-outline"
            size={25} color="#071B2C" />
          <Text style={styles.buttonText}>
            Прослушать экскурсию
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondary}
          onPress={() => Speech.stop()}
        >
          <Text style={styles.subtitle}>
            Остановить аудио
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Main', {
            screen: 'Map',
            params: { selectedPlace: place.id }
          })}
        >
          <Ionicons name="map-outline"
            size={24} color="#071B2C" />
          <Text style={styles.buttonText}>
            Показать на карте
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071B2C',
  },
  image: {
    width: '100%',
    height: 300,
  },
  placeholder: {
    height: 220,
    backgroundColor: '#103B50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 22,
    paddingBottom: 45,
  },
  category: {
    color: '#80D4E5',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 12,
  },
  title: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 16,
  },
  section: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },
  description: {
    color: '#D5EFF5',
    fontSize: 17,
    lineHeight: 26,
  },
  languages: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  language: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: '#103B50',
  },
  active: {
    backgroundColor: '#80D4E5',
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#80D4E5',
    padding: 17,
    borderRadius: 16,
    marginTop: 12,
  },
  buttonText: {
    color: '#071B2C',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secondary: {
    alignItems: 'center',
    padding: 14,
  },
});
