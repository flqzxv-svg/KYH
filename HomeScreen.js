
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';
import { places } from '../data/places';

export default function HomeScreen({ navigation }) {

  const menu = [
    { title: 'Карта', icon: 'map-outline', screen: 'Map' },
    { title: 'Аудиогид', icon: 'headset-outline', screen: 'Guide' },
    { title: 'История', icon: 'book-outline', screen: 'History' },
    { title: 'Офлайн', icon: 'download-outline', screen: 'Offline' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>ААРТЫК</Text>
            <Text style={styles.subtitle}>
              Цифровой гид по Якутии
            </Text>
          </View>
          <Ionicons name="compass-outline"
            size={38} color="#80D4E5" />
        </View>

        <ImageBackground
          source={require('../assets/images/yakutia.jpg')}
          style={styles.hero}
          imageStyle={{ borderRadius: 28 }}
        >
          <LinearGradient
            colors={['transparent', '#071B2CEE']}
            style={styles.heroGradient}
          >
            <Text style={styles.heroTitle}>
              Открой свою Якутию
            </Text>

            <Text style={styles.heroText}>
              История, культура и удивительные места
            </Text>

            <TouchableOpacity
              style={styles.heroButton}
              onPress={() => navigation.navigate('Map')}
            >
              <Text style={styles.buttonText}>
                Начать путешествие
              </Text>
              <Ionicons name="arrow-forward"
                size={20} color="#071B2C" />
            </TouchableOpacity>
          </LinearGradient>
        </ImageBackground>

        <Text style={styles.sectionTitle}>
          Возможности
        </Text>

        <View style={styles.menu}>
          {menu.map(item => (
            <TouchableOpacity
              key={item.screen}
              style={styles.menuItem}
              onPress={() => navigation.navigate(
                'PlaceDetails', { id: place.id }
              )}
            >
              <BlurView
                intensity={25}
                tint="dark"
                style={styles.glass}
              >
                <Ionicons
                  name={item.icon}
                  size={30}
                  color="#80D4E5"
                />
                <Text style={styles.menuText}>
                  {item.title}
                </Text>
              </BlurView>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Популярные места
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Places')}
          >
            <Text style={styles.link}>Все места</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {places.map(place => (
            <TouchableOpacity
              key={place.id}
              style={styles.placeCard}
              onPress={() => navigation.navigate('Places')}
            >
              <Image
                source={place.image}
                style={styles.placeImage}
              />

              <View style={styles.placeInfo}>
                <Text style={styles.category}>
                  {place.category}
                </Text>
                <Text style={styles.placeName}>
                  {place.name}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.offline}>
          <Ionicons name="cloud-offline-outline"
            size={28} color="#80D4E5" />
          <View style={{ flex: 1 }}>
            <Text style={styles.placeName}>
              Путешествуй без интернета
            </Text>
            <Text style={styles.subtitle}>
              Справочные материалы всегда доступны
            </Text>
          </View>
        </View>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
  subtitle: {
    color: '#9CCEDB',
    fontSize: 13,
    marginTop: 5,
  },
  hero: {
    height: 270,
    overflow: 'hidden',
    borderRadius: 28,
  },
  heroGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  heroTitle: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  heroText: {
    color: '#D5EFF5',
    fontSize: 14,
    marginVertical: 10,
  },
  heroButton: {
    backgroundColor: '#80D4E5',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonText: {
    color: '#071B2C',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  menuItem: {
    width: '23%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#31556A',
    backgroundColor: '#103B50',
  },
  glass: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  link: {
    color: '#80D4E5',
  },
  placeCard: {
    width: 185,
    backgroundColor: '#103B50',
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 14,
  },
  placeImage: {
    width: '100%',
    height: 130,
  },
  placeInfo: {
    padding: 14,
  },
  category: {
    color: '#80D4E5',
    fontSize: 12,
  },
  placeName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5,
  },
  offline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#103B50',
    padding: 18,
    borderRadius: 20,
    marginVertical: 25,
  },
});
