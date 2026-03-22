import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import MapView, { Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

export default function MapScreen() {
  const [tracking, setTracking] = useState(false);

  const toggleTracking = () => {
    if (!tracking) {
      setTracking(true);
      Alert.alert('Session Started', 'GPS tracking active. Walk your territory!');
    } else {
      setTracking(false);
      Alert.alert('Session Ended', 'Route saved! You claimed this territory.');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 12.8698,
          longitude: 74.8432,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation
        followsUserLocation={tracking}
      />
      <View style={styles.overlay}>
        <Text style={styles.title}>CONQUEST MAP</Text>
        <TouchableOpacity
          style={[styles.btn, tracking && styles.btnStop]}
          onPress={toggleTracking}>
          <Text style={styles.btnText}>{tracking ? '⏹ END SESSION' : '▶ START SESSION'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  overlay: {
    position: 'absolute', bottom: 32, left: 16, right: 16,
    alignItems: 'center',
  },
  title: { color: '#00FF88', fontWeight: '900', fontSize: 18, letterSpacing: 4, marginBottom: 16 },
  btn: {
    backgroundColor: '#00FF88', borderRadius: 16, paddingVertical: 16,
    paddingHorizontal: 32, width: '100%', alignItems: 'center',
  },
  btnStop: { backgroundColor: '#FF4444' },
  btnText: { color: '#0A0A0F', fontWeight: '800', fontSize: 16 },
});
