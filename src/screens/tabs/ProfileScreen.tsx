import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useStore } from '../../store';
import { logOut } from '../../firebase/authService';

export default function ProfileScreen() {
  const { user, totalDistance, zonesOwned } = useStore();

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PROFILE</Text>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user?.email?.[0]?.toUpperCase() || '?'}</Text>
      </View>
      <Text style={styles.email}>{user?.email || 'Anonymous'}</Text>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{zonesOwned}</Text>
          <Text style={styles.statLabel}>Zones Owned</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{totalDistance.toFixed(1)}km</Text>
          <Text style={styles.statLabel}>Total Distance</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>0</Text>
          <Text style={styles.statLabel}>Streak Days</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, alignItems: 'center' },
  title: { color: '#00FF88', fontSize: 24, fontWeight: '900', letterSpacing: 4, marginTop: 48, marginBottom: 32 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#00FF88', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 32, fontWeight: '900', color: '#0A0A0F' },
  email: { color: '#fff', fontSize: 16, marginBottom: 32 },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 48 },
  stat: { backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16, alignItems: 'center', flex: 1 },
  statNum: { color: '#00FF88', fontSize: 22, fontWeight: '900' },
  statLabel: { color: '#666', fontSize: 11, marginTop: 4, textAlign: 'center' },
  logoutBtn: { backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16, width: '100%', alignItems: 'center' },
  logoutText: { color: '#FF4444', fontWeight: '700', fontSize: 16 },
});
