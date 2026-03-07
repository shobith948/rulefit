import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../../store";
import { COLORS } from "../../constants";

export default function SignupScreen() {
  const router = useRouter();
  const setUser = useStore((s) => s.setUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    if (!name || !email || !password) {
      Alert.alert("Missing fields", "Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Weak password", "Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    // TODO: Replace with real API call
    await new Promise((r) => setTimeout(r, 1000));
    setUser({
      id: Math.random().toString(36).slice(2),
      name,
      email,
      colorIndex: 0,
      zonesOwned: 0,
      totalDistance: 0,
      rank: 999,
      streak: 0,
    });
    setLoading(false);
    router.replace("/(tabs)/map");
  }

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">

          <Text style={s.logo}>RULE<Text style={{ color: COLORS.orange }}>IT</Text></Text>
          <Text style={s.heading}>Start your{"\n"}<Text style={{ color: COLORS.orange }}>conquest.</Text></Text>
          <Text style={s.sub}>Create an account. Own your neighbourhood.</Text>

          <View style={s.card}>
            <TextInput
              style={s.input}
              placeholder="Your battle name"
              placeholderTextColor={COLORS.textMuted}
              value={name}
              onChangeText={setName}
            />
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
              placeholder="Create password"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* Zone teaser */}
            <View style={s.zonePill}>
              <Text style={{ fontSize: 22 }}>📍</Text>
              <View>
                <Text style={s.zoneTitle}>Location detected nearby</Text>
                <Text style={s.zoneSub}>Zones available to conquer near you</Text>
              </View>
            </View>

            <TouchableOpacity style={s.btn} onPress={handleSignup} activeOpacity={0.85}>
              <Text style={s.btnText}>{loading ? "Creating..." : "Create Account & Rule"}</Text>
            </TouchableOpacity>

            <View style={s.divider}>
              <View style={s.dividerLine} />
              <Text style={s.dividerText}>or</Text>
              <View style={s.dividerLine} />
            </View>

            <TouchableOpacity style={s.googleBtn} activeOpacity={0.85}>
              <Text style={s.googleText}>Sign up with Google</Text>
            </TouchableOpacity>

            <Text style={s.terms}>By signing up, you agree to our Terms of Service & Privacy Policy.</Text>

            <TouchableOpacity onPress={() => router.push("/(auth)/login")} style={{ marginTop: 20, alignItems: "center" }}>
              <Text style={s.switchText}>
                Already ruling? <Text style={{ color: COLORS.orange, fontFamily: "Syne_700Bold" }}>Log in →</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: COLORS.bg },
  scroll:     { flexGrow: 1, padding: 24, paddingTop: 40 },
  logo:       { fontFamily: "Syne_800ExtraBold", fontSize: 20, color: "#fff", letterSpacing: 2, marginBottom: 32 },
  heading:    { fontFamily: "Syne_800ExtraBold", fontSize: 36, color: "#fff", lineHeight: 42, marginBottom: 8 },
  sub:        { fontFamily: "DMSans_400Regular", fontSize: 14, color: COLORS.textSecond, marginBottom: 40 },
  card:       { backgroundColor: "rgba(255,255,255,0.04)", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: COLORS.border },
  input:      { backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 12, padding: 16, color: "#fff", fontFamily: "DMSans_400Regular", fontSize: 15, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  btn:        { backgroundColor: COLORS.orange, borderRadius: 14, padding: 16, alignItems: "center", shadowColor: COLORS.orange, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, marginBottom: 14 },
  btnText:    { color: "#fff", fontFamily: "Syne_700Bold", fontSize: 16, letterSpacing: 0.5 },
  divider:    { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 4 },
  dividerLine:{ flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText:{ color: COLORS.textMuted, fontFamily: "DMMono_400Regular", fontSize: 12 },
  googleBtn:  { backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 14, padding: 14, alignItems: "center", borderWidth: 1, borderColor: COLORS.border, marginTop: 12 },
  googleText: { color: "#fff", fontFamily: "DMSans_500Medium", fontSize: 14 },
  zonePill:   { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "rgba(255,77,0,0.08)", borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "rgba(255,77,0,0.2)", marginBottom: 20 },
  zoneTitle:  { fontFamily: "Syne_700Bold", fontSize: 12, color: COLORS.orangeLight },
  zoneSub:    { fontFamily: "DMMono_400Regular", fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  terms:      { fontFamily: "DMMono_400Regular", fontSize: 10, color: COLORS.textMuted, textAlign: "center", marginTop: 14, lineHeight: 16 },
  switchText: { color: COLORS.textSecond, fontFamily: "DMSans_400Regular", fontSize: 14 },
});
