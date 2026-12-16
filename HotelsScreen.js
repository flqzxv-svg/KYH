
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { hotels } from '../data/hotels';

export default function HotelsScreen() {
  const [search, setSearch] = useState('');
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = hotels.filter(hotel =>
    (hotel.name + ' ' + hotel.city)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>Отели Якутии</Text>

      <Text style={styles.subtitle}>
        Найдите место для проживания
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Введите город или улус"
        placeholderTextColor="#8097A8"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.card}>
        {[
          ['Количество ночей', nights, setNights],
          ['Количество гостей', guests, setGuests]
        ].map(([label, value, setter]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.text}>{label}</Text>

            <TouchableOpacity
              style={styles.counter}
              onPress={() => setter(Math.max(1, value - 1))}
            >
              <Text style={styles.title}>−</Text>
            </TouchableOpacity>

            <Text style={styles.title}>{value}</Text>

            <TouchableOpacity
              style={styles.counter}
              onPress={() => setter(Math.min(30, value + 1))}
            >
              <Text style={styles.title}>+</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {filtered.map(hotel => (
        <View key={hotel.id} style={styles.card}>

          <Ionicons name="bed-outline"
            size={50} color="#80D4E5" />

          <Text style={styles.title}>{hotel.name}</Text>
          <Text style={styles.subtitle}>{hotel.city}</Text>

          <Text style={styles.text}>
            {hotel.description}
          </Text>

          <Text style={styles.text}>
            ★ {hotel.rating} · Демо
          </Text>

          <Text style={styles.price}>
            {hotel.price} ₽ / ночь
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setSelected(hotel)}
          >
            <Text style={styles.buttonText}>
              Забронировать
            </Text>
          </TouchableOpacity>

        </View>
      ))}

      {selected && (
        <View style={styles.card}>
          <Text style={styles.title}>
            Предварительный расчёт
          </Text>

          <Text style={styles.text}>{selected.name}</Text>
          <Text style={styles.text}>Ночей: {nights}</Text>
          <Text style={styles.text}>Гостей: {guests}</Text>

          <Text style={styles.price}>
            Итого: {selected.price * nights} ₽
          </Text>

          <Text style={styles.subtitle}>
            Демонстрация. Реальное бронирование
            пока не выполняется.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setSelected(null)}
          >
            <Text style={styles.buttonText}>Закрыть</Text>
          </TouchableOpacity>
        </View>
      )}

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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 14,
    marginVertical: 8,
  },
  input: {
    backgroundColor: '#103B50',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginVertical: 15,
  },
  card: {
    backgroundColor: '#103B50',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 8,
  },
  counter: {
    backgroundColor: '#176B87',
    padding: 10,
    borderRadius: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  text: {
    color: '#D5EFF5',
    fontSize: 15,
  },
  price: {
    color: '#80D4E5',
    fontSize: 24,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#80D4E5',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#071B2C',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
