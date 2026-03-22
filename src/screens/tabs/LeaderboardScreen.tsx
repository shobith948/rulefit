import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const MOCK_DATA = [
  { id: '1', name: 'ShadowRunner', zones: 47, distance: '124km', rank: 1 },
  { id: '2', name: 'StreetKing', zones: 38, distance: '98km', rank: 2 },
  { id: '3', name: 'NightWalker', zones: 31, distance: '87km', rank: 3 },
  { id: '4', name: 'You', zones: 12, distance: '34km', rank: 4 },
  { id: '5', name: 'CityGhost', zones: 9, distance: '28km', rank: 5 },
];

const medals = ['🥇', '🥈', '🥉'];

export default function LeaderboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LEADERBOARD</Text>
      <Text style={styles.subtitle}>Mangaluru City</Text>
      <FlatList
        data={MOCK_DATA}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={[styles.row, item.name === 'You' && styles.youRow]}>
            <Text style={styles.rank}>{medals[item.rank - 1] || `#${item.rank}`}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.stats}>{item.zones} zones · {item.distance}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 16 },
  title: { color: '#00FF88', fontSize: 24, fontWeight: '900', letterSpacing: 4, marginTop: 48, textAlign: 'center' },
  subtitle: { color: '#666', textAlign: 'center', marginBottom: 24 },
  row: { flexDirection: 'row', backgroundColor: '#1A1A2E', borderRadius: 12, padding: 16, marginBottom: 8, alignItems: 'center' },
  youRow: { borderColor: '#00FF88', borderWidth: 1 },
  rank: { fontSize: 24, marginRight: 16 },
  info: { flex: 1 },
  name: { color: '#fff', fontWeight: '700', fontSize: 16 },
  stats: { color: '#666', fontSize: 13, marginTop: 2 },
});
