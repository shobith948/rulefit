import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import MapView, { Polygon, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../../store";
import { useLocationTracking } from "../../hooks/useLocationTracking";
import { COLORS } from "../../constants";

const { width, height } = Dimensions.get("window");

// Dark map style for RuleIt
const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0a0a0a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#444" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0a0a0a" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#111" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#050d1a" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

export default function MapScreen() {
  const session = useStore((s) => s.session);
  const user = useStore((s) => s.user);
  const zones = useStore((s) => s.zones);
  const startSession = useStore((s) => s.startSession);
  const stopSession = useStore((s) => s.stopSession);
  const { coords, error } = useLocationTracking();

  const myZoneCount = Object.values(zones).filter((z) => z.ownerId === user?.id).length;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>

      {/* MAP */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        customMapStyle={DARK_MAP_STYLE}
        showsUserLocation={true}
        followsUserLocation={session.active}
        initialRegion={{
          latitude: coords?.lat ?? 12.8698,   // defaults to Mangaluru
          longitude: coords?.lng ?? 74.8431,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {/* Render owned zones as polygons */}
        {Object.values(zones).map((zone) => (
          zone.ownerColor ? (
            <Polygon
              key={zone.h3Index}
              coordinates={[]} // TODO: convert h3Index to lat/lng boundary via h3-js cellToBoundary()
              fillColor={zone.ownerColor + "55"}
              strokeColor={zone.ownerColor}
              strokeWidth={1.5}
            />
          ) : null
        ))}
      </MapView>

      {/* TOP BAR */}
      <SafeAreaView style={s.topBar} edges={["top"]}>
        <View style={s.topRow}>
          <Text style={s.logo}>RULE<Text style={{ color: COLORS.orange }}>IT</Text></Text>
          <View style={s.zoneBadge}>
            <Text style={s.zoneBadgeText}>⬡ {myZoneCount} zones</Text>
          </View>
        </View>
        {error && (
          <View style={s.errorBanner}>
            <Text style={s.errorText}>⚠️ {error}</Text>
          </View>
        )}
      </SafeAreaView>

      {/* BOTTOM SESSION BAR */}
      <View style={s.bottomBar}>
        <View style={{ flex: 1 }}>
          {session.active ? (
            <>
              <Text style={s.sessionLabel}>● CONQUERING</Text>
              <Text style={s.sessionDist}>{session.distanceKm.toFixed(2)} km</Text>
            </>
          ) : (
            <>
              <Text style={s.sessionLabel}>IDLE</Text>
              <Text style={s.sessionReady}>Ready to rule?</Text>
            </>
          )}
        </View>
        <TouchableOpacity
          style={[s.sessionBtn, session.active && s.sessionBtnStop]}
          onPress={() => session.active ? stopSession() : startSession("run")}
          activeOpacity={0.85}
        >
          <Text style={s.sessionBtnIcon}>{session.active ? "⏹" : "▶"}</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const s = StyleSheet.create({
  topBar:        { position: "absolute", top: 0, left: 0, right: 0, zIndex: 10, padding: 16 },
  topRow:        { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  logo:          { fontFamily: "Syne_800ExtraBold", fontSize: 22, color: "#fff", letterSpacing: 1 },
  zoneBadge:     { backgroundColor: "rgba(255,77,0,0.15)", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: "rgba(255,77,0,0.3)" },
  zoneBadgeText: { color: COLORS.orange, fontFamily: "Syne_700Bold", fontSize: 13 },
  errorBanner:   { backgroundColor: "rgba(255,58,110,0.15)", borderRadius: 10, padding: 10, marginTop: 10, borderWidth: 1, borderColor: "rgba(255,58,110,0.3)" },
  errorText:     { color: COLORS.red, fontFamily: "DMMono_400Regular", fontSize: 12 },
  bottomBar:     { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "rgba(12,12,14,0.97)", borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, borderColor: COLORS.border, padding: 24, flexDirection: "row", alignItems: "center" },
  sessionLabel:  { fontFamily: "DMMono_400Regular", fontSize: 10, color: COLORS.green, letterSpacing: 1, marginBottom: 4 },
  sessionDist:   { fontFamily: "Syne_800ExtraBold", fontSize: 28, color: "#fff" },
  sessionReady:  { fontFamily: "Syne_700Bold", fontSize: 18, color: COLORS.textSecond },
  sessionBtn:    { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.orange, alignItems: "center", justifyContent: "center", shadowColor: COLORS.orange, shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 4 } },
  sessionBtnStop:{ backgroundColor: COLORS.red, shadowColor: COLORS.red },
  sessionBtnIcon:{ fontSize: 24 },
});
