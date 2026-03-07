import { View, Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS, PLAYER_COLORS } from "../../constants";
import { useStore } from "../../store";

const MOCK_LEADERS = [
  { id: "1", name: "StormRaj",  zones: 48, distance: 112.4, streak: 14, colorIndex: 1 },
  { id: "2", name: "NightOwl",  zones: 37, distance: 89.2,  streak: 9,  colorIndex: 2 },
  { id: "3", name: "ZeroKaran", zones: 31, distance: 74.1,  streak: 7,  colorIndex: 3 },
  { id: "4", name: "BladeVicky",zones: 24, distance: 55.0,  streak: 4,  colorIndex: 4 },
  { id: "5", name: "SwiftAnu",  zones: 18, distance: 43.7,  streak: 11, colorIndex: 5 },
];

export default function LeaderboardScreen() {
  const user = useStore((s) => s.user);
  const me = { id: "me", name: user?.name ?? "You", zones: user?.zonesOwned ?? 0, distance: user?.totalDistance ?? 0, streak: user?.streak ?? 0, colorIndex: 0 };
  const all = [...MOCK_LEADERS, me].sort((a, b) => b.zones - a.zones);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.title}>Leaderboard</Text>
        <Text style={s.sub}>City Rankings · This Week</Text>
      </View>

      {/* Top 3 podium */}
      <View style={s.podium}>
        {all.slice(0, 3).map((p, i) => (
          <View key={p.id} style={[s.podiumItem, i === 0 && s.podiumFirst]}>
            <View style={[s.avatar, { backgroundColor: PLAYER_COLORS[p.colorIndex] + "33", borderColor: PLAYER_COLORS[p.colorIndex] }]}>
              <Text style={[s.avatarText, { color: PLAYER_COLORS[p.colorIndex] }]}>{p.name[0]}</Text>
            </View>
            <Text style={s.medal}>{["🥇","🥈","🥉"][i]}</Text>
            <Text style={s.podiumName}>{p.name}</Text>
            <Text style={s.podiumZones}>⬡ {p.zones}</Text>
          </View>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {all.map((p, i) => {
          const isMe = p.id === "me";
          return (
            <View key={p.id} style={[s.row, isMe && s.rowMe]}>
              <Text style={[s.rank, i < 3 && { color: COLORS.yellow }]}>#{i + 1}</Text>
              <View style={[s.dot, { backgroundColor: PLAYER_COLORS[p.colorIndex] }]} />
              <View style={{ flex: 1 }}>
                <Text style={[s.name, isMe && { color: COLORS.orange }]}>{p.name}{isMe ? " (You)" : ""}</Text>
                <Text style={s.meta}>{p.distance.toFixed(1)} km · 🔥 {p.streak}d streak</Text>
              </View>
              <Text style={s.zones}>⬡ {p.zones}</Text>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: COLORS.bg },
  header:      { padding: 24, paddingBottom: 8 },
  title:       { fontFamily: "Syne_800ExtraBold", fontSize: 28, color: "#fff" },
  sub:         { fontFamily: "DMMono_400Regular", fontSize: 11, color: COLORS.textMuted, marginTop: 4, letterSpacing: 0.5 },
  podium:      { flexDirection: "row", justifyContent: "center", gap: 16, padding: 20, paddingBottom: 8 },
  podiumItem:  { alignItems: "center", gap: 6 },
  podiumFirst: { marginBottom: -10, transform: [{ scale: 1.1 }] },
  avatar:      { width: 52, height: 52, borderRadius: 26, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  avatarText:  { fontFamily: "Syne_800ExtraBold", fontSize: 20 },
  medal:       { fontSize: 20 },
  podiumName:  { fontFamily: "Syne_700Bold", fontSize: 12, color: "#fff" },
  podiumZones: { fontFamily: "DMMono_400Regular", fontSize: 11, color: COLORS.textSecond },
  row:         { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 14, marginBottom: 6, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  rowMe:       { borderColor: "rgba(255,77,0,0.3)", backgroundColor: "rgba(255,77,0,0.06)" },
  rank:        { fontFamily: "DMMono_500Medium", fontSize: 13, color: COLORS.textMuted, width: 28 },
  dot:         { width: 10, height: 10, borderRadius: 5 },
  name:        { fontFamily: "Syne_700Bold", fontSize: 14, color: "#fff" },
  meta:        { fontFamily: "DMMono_400Regular", fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  zones:       { fontFamily: "Syne_700Bold", fontSize: 14, color: COLORS.orange },
});
