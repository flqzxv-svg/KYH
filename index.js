import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
import React from 'react';
import {
  Text, View, StyleSheet,
  TouchableOpacity, ScrollView
} from 'react-native';

export default function HomeScreen({ navigation }) {

  const menu = [
    { title: '🗺 Интерактивная карта', screen: 'Map' },
    { title: '🎧 Голосовой гид', screen: 'Guide' },
    { title: '🏔 Достопримечательности', screen: 'Places' },
    { title: '📖 История и культура', screen: 'History' },
    { title: '📥 Офлайн-режим', screen: 'Offline' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>ААРТЫК</Text>
      <Text style={styles.subtitle}>
        Цифровой гид по Якутии
      </Text>

      <View style={styles.banner}>
        <Text style={styles.heading}>Открой родной край</Text>
        <Text style={styles.subtitle}>
          Путешествуй. Изучай. Открывай.
        </Text>
      </View>

      {menu.map(item => (
        <TouchableOpacity
          key={item.screen}
          style={styles.button}
          onPress={() => navigation.navigate(item.screen)}
        >
          <Text style={styles.buttonText}>
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B2538',
    padding: 24,
    paddingTop: 60,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 5,
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 16,
    marginTop: 10,
    marginBottom: 15,
  },
  banner: {
    backgroundColor: '#176B87',
    padding: 24,
    borderRadius: 24,
    marginBottom: 25,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#173F53',
    padding: 20,
    borderRadius: 16,
    marginBottom: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
});