
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Speech from 'expo-speech';
import { places } from '../data/places';

export default function PlacesScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedUlus, setSelectedUlus] = useState('Все');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const uluses = [
    'Все',
    ...new Set(places.map(place => place.ulus).filter(Boolean))
  ];

  const categories = [
    'Все',
    ...new Set(places.map(place => place.category))
  ];

  const filtered = places.filter(place => {
    const query = search.toLowerCase();

    const matchesSearch =
      place.name.toLowerCase().includes(query) ||
      (place.ulus || '').toLowerCase().includes(query);

    const matchesUlus =
      selectedUlus === 'Все' ||
      place.ulus === selectedUlus;

    const matchesCategory =
      selectedCategory === 'Все' ||
      place.category === selectedCategory;

    return matchesSearch &&
      matchesUlus &&
      matchesCategory;
  });

  async function speak(text) {
    await Speech.stop();
    Speech.speak(text, {
      language: 'ru-RU',
      rate: 0.9,
    });
  }

  const goToDetails = (id) => {
    navigation.navigate('PlaceDetails', { id });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Text style={styles.heading}>
          Открой Якутию
        </Text>

        <Text style={styles.subtitle}>
          Достопримечательности родного края
        </Text>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={22}
            color="#80D4E5"
          />

          <TextInput
            style={styles.input}
            placeholder="Найти место или улус"
            placeholderTextColor="#8097A8"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={styles.section}>Улусы и районы</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {uluses.map(ulus => (
            <TouchableOpacity
              key={ulus}
              onPress={() => setSelectedUlus(ulus)}
              style={[
                styles.filter,
                selectedUlus === ulus && styles.activeFilter
              ]}
            >
              <Text style={[
                styles.filterText,
                selectedUlus === ulus && styles.activeText
              ]}>
                {ulus}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.section}>Категории</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.filter,
                selectedCategory === category &&
                  styles.activeFilter
              ]}
            >
              <Text style={[
                styles.filterText,
                selectedCategory === category &&
                  styles.activeText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.result}>
          Найдено объектов: {filtered.length}
        </Text>

        {filtered.map(place => (
          <View key={place.id} style={styles.card}>

            <Image
              source={place.image}
              style={styles.image}
            />

            <View style={styles.content}>

              <Text style={styles.category}>
                {place.category}
              </Text>

              <Text style={styles.title}>
                {place.name}
              </Text>

              <View style={styles.location}>
                <Ionicons
                  name="location-outline"
                  size={17}
                  color="#80D4E5"
                />

                <Text style={styles.subtitle}>
                  {place.ulus}
                </Text>
              </View>

              <Text style={styles.description}>
                {place.description}
              </Text>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => goToDetails(place.id)}
              >
                <Text style={styles.filterText}>
                  Подробнее
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.button}
                onPress={() => speak(place.description)}
              >
                <Ionicons
                  name="play-circle-outline"
                  size={23}
                  color="#071B2C"
                />

                <Text style={styles.buttonText}>
                  Прослушать
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => Speech.stop()}
              >
                <Text style={styles.filterText}>
                  Остановить аудио
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate('Map', {
                  selectedPlace: place.id
                })}
              >
                <Ionicons
                  name="map-outline"
                  size={20}
                  color="#80D4E5"
                />

                <Text style={styles.filterText}>
                  Открыть карту
                </Text>
              </TouchableOpacity>

            </View>
          </View>
        ))}

        {filtered.length === 0 && (
          <Text style={styles.description}>
            Ничего не найдено
          </Text>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071B2C',
    paddingHorizontal: 18,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 15,
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 14,
    marginVertical: 5,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#103B50',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    marginVertical: 20,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  section: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 12,
  },
  filter: {
    backgroundColor: '#103B50',
    borderRadius: 20,
    paddingHorizontal: 17,
    paddingVertical: 10,
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: '#80D4E5',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  activeText: {
    color: '#071B2C',
    fontWeight: 'bold',
  },
  result: {
    color: '#9CCEDB',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#103B50',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 210,
  },
  content: {
    padding: 18,
  },
  category: {
    color: '#80D4E5',
    fontSize: 13,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  description: {
    color: '#D5EFF5',
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 14,
  },
  button: {
    backgroundColor: '#80D4E5',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#071B2C',
    fontWeight: 'bold',
  },
  secondaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#31556A',
    borderRadius: 14,
    padding: 13,
    marginTop: 10,
  },
});
