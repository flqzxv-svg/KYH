
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <iframe
        title="Карта Якутии"
        src="https://www.openstreetmap.org/export/embed.html?bbox=105,55,160,75&layer=mapnik"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          flex: 1,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B2538',
  },
});
