import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useStore } from "../../store";
import { COLORS, PLAYER_COLORS } from "../../constants";

const BADGES = [
  { icon: "⚔️", label: "First Conqueror", earned: true },
  { icon: "🔥", label: "7-Day Streak",    earned: true },
  { icon: "🏃", label: "50km Club",        earned: false },
  { icon: "👑", label: "Zone King",        earned: false },
  { icon: "🛡️", label: "Defender",         earned: false },
  { icon: "🌍", label: "City Ruler",       earned: false },
];

export default function ProfileScreen() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const logout = useStore((s) => s.logout);
  const color = PLAYER_COLORS[user?.colorIndex ?? 0];

  function handleLogout() {
    logout();
    router.replace("/(auth)/login");
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }}>

        {/* Avatar */}
        <View style={s.avatarRow}>
          <View style={[s.avatar, { backgroundColor: color + "22", borderColor: color }]}>
            <Text style={[s.avatarText, { color }]}>{user?.name?.[0] ?? "?"}</Text>
          </View>
          <View>
            <Text style={s.name}>{user?.name}</Text>
            <Text style={s.email}>{user?.email}</Text>
            <View style={[s.rankBadge, { borderColor: color + "55" }]}>
              <Text style={[s.rankText, { color }]}>Rank #{user?.rank}</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsGrid}>
          {[
            { label: "Zones Owned",   value: user?.zonesOwned ?? 0,              icon: "⬡" },
            { label: "Total Distance",value: `${user?.totalDistance?.toFixed(1)} km`, icon: "📍" },
            { label: "Day Streak",    value: `${user?.streak}d`,                 icon: "🔥" },
            { label: "City Rank",     value: `#${user?.rank}`,                   icon: "🏆" },
          ].map((s2) => (
            <View key={s2.label} style={s.statCard}>
              <Text style={s.statIcon}>{s2.icon}</Text>
              <Text style={s.statValue}>{s2.value}</Text>
              <Text style={s.statLabel}>{s2.label}</Text>
            </View>
          ))}
        </View>

        {/* Badges */}
        <Text style={s.sectionTitle}>Badges</Text>
        <View style={s.badgesGrid}>
          {BADGES.map((b) => (
            <View key={b.label} style={[s.badge, !b.earned && s.badgeLocked]}>
              <Text style={[s.badgeIcon, !b.earned && { opacity: 0.2 }]}>{b.icon}</Text>
              <Text style={[s.badgeLabel, !b.earned && { color: COLORS.textMuted }]}>{b.label}</Text>
            </View>
          ))}
        </View>

        {/* Settings */}
        <Text style={s.sectionTitle}>Account</Text>
        {["Edit Profile", "Notification Settings", "Connect Fitness App", "Privacy Settings"].map((item) => (
          <TouchableOpacity key={item} style={s.menuItem}>
            <Text style={s.menuText}>{item}</Text>
            <Text style={s.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Text style={s.logoutText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: COLORS.bg },
  avatarRow:   { flexDirection: "row", alignItems: "center", gap: 18, marginBottom: 32 },
  avatar:      { width: 72, height: 72, borderRadius: 36, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  avatarText:  { fontFamily: "Syne_800ExtraBold", fontSize: 30 },
  name:        { fontFamily: "Syne_800ExtraBold", fontSize: 22, color: "#fff", marginBottom: 2 },
  email:       { fontFamily: "DMMono_400Regular", fontSize: 11, color: COLORS.textMuted, marginBottom: 8 },
  rankBadge:   { borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, alignSelf: "flex-start" },
  rankText:    { fontFamily: "DMMono_500Medium", fontSize: 11 },
  statsGrid:   { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 32 },
  statCard:    { flex: 1, minWidth: "45%", backgroundColor: COLORS.surface, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 16, alignItems: "center" },
  statIcon:    { fontSize: 22, marginBottom: 6 },
  statValue:   { fontFamily: "Syne_800ExtraBold", fontSize: 22, color: COLORS.orange, marginBottom: 2 },
  statLabel:   { fontFamily: "DMMono_400Regular", fontSize: 10, color: COLORS.textMuted, textAlign: "center" },
  sectionTitle:{ fontFamily: "DMMono_500Medium", fontSize: 10, color: COLORS.textMuted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 },
  badgesGrid:  { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 32 },
  badge:       { backgroundColor: COLORS.surface, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, padding: 14, alignItems: "center", minWidth: "30%", flex: 1 },
  badgeLocked: { opacity: 0.5 },
  badgeIcon:   { fontSize: 24, marginBottom: 6 },
  badgeLabel:  { fontFamily: "DMMono_400Regular", fontSize: 9, color: COLORS.textSecond, textAlign: "center" },
  menuItem:    { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, backgroundColor: COLORS.surface, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, marginBottom: 8 },
  menuText:    { fontFamily: "DMSans_500Medium", fontSize: 14, color: "#fff" },
  menuArrow:   { fontFamily: "DMSans_400Regular", fontSize: 20, color: COLORS.textMuted },
  logoutBtn:   { marginTop: 24, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: "rgba(255,58,110,0.3)", alignItems: "center" },
  logoutText:  { fontFamily: "Syne_700Bold", fontSize: 14, color: COLORS.red },
});
