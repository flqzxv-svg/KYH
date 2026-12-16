
import React, {
  useEffect,
  useState,
  useRef
} from 'react';

import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { places } from '../data/places';

export default function MapScreen({
  route,
  navigation
}) {
  const mapRef = useRef(null);
  const [permission, setPermission] = useState(false);
  const [ready, setReady] = useState(false);

  const selectedPlace = route.params?.selectedPlace;

  useEffect(() => {
    Location.requestForegroundPermissionsAsync()
      .then(result => {
        setPermission(result.status === 'granted');
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!ready || !selectedPlace) return;

    const place = places.find(
      item => item.id === selectedPlace
    );

    if (place) {
      mapRef.current?.animateToRegion({
        latitude: place.latitude,
        longitude: place.longitude,
        latitudeDelta: 0.08,
        longitudeDelta: 0.08,
      }, 1000);
    }
  }, [selectedPlace, ready]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        onMapReady={() => setReady(true)}
        showsUserLocation={permission}
        showsMyLocationButton={permission}
        initialRegion={{
          latitude: 64.5,
          longitude: 129.5,
          latitudeDelta: 15,
          longitudeDelta: 25,
        }}
      >
        {places.map(place => (
          <Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.name}
            description={place.ulus}
            onCalloutPress={() => navigation.navigate(
              'PlaceDetails', { id: place.id }
            )}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
