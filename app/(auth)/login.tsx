import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Svg, Polygon, Defs, Pattern, Rect } from "react-native-svg";
import { useStore } from "../../store";
import { COLORS } from "../../constants";

function HexBg() {
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Defs>
        <Pattern id="hex" x="0" y="0" width="56" height="48" patternUnits="userSpaceOnUse">
          <Polygon points="28,2 52,14 52,34 28,46 4,34 4,14"
            fill="none" stroke="#FF4D00" strokeWidth="0.8" opacity="0.12" />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#hex)" />
    </Svg>
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const setUser = useStore((s) => s.setUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return;
    }
    setLoading(true);
    // TODO: Replace with real API call (Firebase Auth / your backend)
    await new Promise((r) => setTimeout(r, 1000));
    setUser({
      id: "user_001",
      name: "Shobith",
      email,
      colorIndex: 0,
      zonesOwned: 12,
      totalDistance: 24.6,
      rank: 12,
      streak: 5,
    });
    setLoading(false);
    router.replace("/(tabs)/map");
  }

  return (
    <SafeAreaView style={s.safe}>
      <HexBg />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">

          {/* Logo */}
          <Text style={s.logo}>RULE<Text style={{ color: COLORS.orange }}>IT</Text></Text>
          <Text style={s.heading}>Welcome back,{"\n"}<Text style={{ color: COLORS.orange }}>Conqueror.</Text></Text>
          <Text style={s.sub}>Your territories are waiting.</Text>

          {/* Inputs */}
          <View style={s.card}>
            <TextInput
              style={s.input}
              placeholder="Email address"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={s.input}
              placeholder="Password"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={s.forgot}>
              <Text style={s.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={s.btn} onPress={handleLogin} activeOpacity={0.85}>
              <Text style={s.btnText}>{loading ? "Loading..." : "Log In & Conquer"}</Text>
            </TouchableOpacity>

            <View style={s.divider}>
              <View style={s.dividerLine} />
              <Text style={s.dividerText}>or</Text>
              <View style={s.dividerLine} />
            </View>

            <TouchableOpacity style={s.googleBtn} activeOpacity={0.85}>
              <Text style={s.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/(auth)/signup")} style={{ marginTop: 24, alignItems: "center" }}>
              <Text style={s.switchText}>
                New here? <Text style={{ color: COLORS.orange, fontFamily: "Syne_700Bold" }}>Claim your first zone →</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: COLORS.bg },
  scroll:      { flexGrow: 1, padding: 24, paddingTop: 40 },
  logo:        { fontFamily: "Syne_800ExtraBold", fontSize: 20, color: "#fff", letterSpacing: 2, marginBottom: 32 },
  heading:     { fontFamily: "Syne_800ExtraBold", fontSize: 36, color: "#fff", lineHeight: 42, marginBottom: 8 },
  sub:         { fontFamily: "DMSans_400Regular", fontSize: 14, color: COLORS.textSecond, marginBottom: 40 },
  card:        { backgroundColor: "rgba(255,255,255,0.04)", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: COLORS.border },
  input:       { backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 12, padding: 16, color: "#fff", fontFamily: "DMSans_400Regular", fontSize: 15, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  forgot:      { alignItems: "flex-end", marginBottom: 20 },
  forgotText:  { color: COLORS.orangeLight, fontFamily: "DMSans_500Medium", fontSize: 13 },
  btn:         { backgroundColor: COLORS.orange, borderRadius: 14, padding: 16, alignItems: "center", shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, marginBottom: 14 },
  btnText:     { color: "#fff", fontFamily: "Syne_700Bold", fontSize: 16, letterSpacing: 0.5 },
  divider:     { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 4 },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { color: COLORS.textMuted, fontFamily: "DMMono_400Regular", fontSize: 12 },
  googleBtn:   { backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 14, padding: 14, alignItems: "center", borderWidth: 1, borderColor: COLORS.border, marginTop: 12 },
  googleText:  { color: "#fff", fontFamily: "DMSans_500Medium", fontSize: 14 },
  switchText:  { color: COLORS.textSecond, fontFamily: "DMSans_400Regular", fontSize: 14 },
});
