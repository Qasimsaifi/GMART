import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  Image,
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { supabase } from "../lib/supabase";

WebBrowser.maybeCompleteAuthSession();

const logoImage = require("../assets/images/logo.png");

export default function Login() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [loading, setLoading] = React.useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      // Important for mobile flow
      const redirectTo = AuthSession.makeRedirectUri({
        scheme: "gmart",
        path: "auth-callback",
      });

      console.log("Redirect URI:", redirectTo);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo, // must match gmart://auth-callback
          skipBrowserRedirect: false,
        },
      });

      if (error) throw error;

      console.log("Supabase returned:", data);
      if (data?.url) {
        // Open the browser manually
        await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      }
    } catch (err) {
      console.error("Google Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#0d0d0d" : "#fafafa" },
      ]}
    >
      <View style={styles.header}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
          Welcome to GMart
        </Text>
        <Text style={[styles.subtitle, { color: isDark ? "#aaa" : "#444" }]}>
          Fast groceries, food & essentials — delivered in 10 minutes ⚡
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.googleButton,
          {
            backgroundColor: isDark ? "#1a1a1a" : "#fff",
            borderColor: isDark ? "#333" : "#ddd",
          },
        ]}
        onPress={handleGoogleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#295e42" />
        ) : (
          <>
            <Ionicons name="logo-google" size={22} color="#295e42" />
            <Text
              style={[styles.googleText, { color: isDark ? "#fff" : "#000" }]}
            >
              Continue with Google
            </Text>
          </>
        )}
      </TouchableOpacity>

      <Text style={[styles.footer, { color: isDark ? "#666" : "#777" }]}>
        © 2025 GMart — Made in Gawan with ❤️
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  header: { alignItems: "center", marginBottom: 60 },
  logo: { width: 120, height: 120, borderRadius: 24, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: "800", letterSpacing: 0.3 },
  subtitle: { fontSize: 15, textAlign: "center", marginTop: 8, lineHeight: 22 },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 14,
    width: "90%",
  },
  googleText: { fontSize: 16, fontWeight: "600" },
  footer: { position: "absolute", bottom: 20, textAlign: "center", fontSize: 13, opacity: 0.7 },
});
