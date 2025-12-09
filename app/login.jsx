// app/login.jsx
import { Ionicons } from "@expo/vector-icons";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import {
    ActivityIndicator,
    Image,
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from "react-native";
import { supabase } from "../lib/supabase";

WebBrowser.maybeCompleteAuthSession(); // required

const logoImage = require("../assets/images/logo.png");

function parseFragment(fragment) {
    // fragment may start with '#' or not
    const part = fragment.startsWith("#") ? fragment.slice(1) : fragment;
    const params = new URLSearchParams(part);
    return Object.fromEntries(params.entries());
}

export default function Login() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";
    const [loading, setLoading] = useState(false);

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            // Build redirect URI for mobile deep link
            const redirectTo = AuthSession.makeRedirectUri({
                scheme: "gmart",
                path: "auth-callback",
                preferLocalhost: false,
            });

            console.log("🔗 Redirect URI:", redirectTo);

            // Kick off Supabase OAuth - returns 'data.url'
            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo, // instruct Supabase where to redirect
                    skipBrowserRedirect: false,
                },
            });

            if (error) {
                console.error("supabase.signInWithOAuth error:", error);
                setLoading(false);
                return;
            }

            if (!data?.url) {
                console.error("No URL returned from signInWithOAuth", data);
                setLoading(false);
                return;
            }

            console.log("🌐 Opening browser for Google login...");
            // open auth session
            const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
            console.log("🌐 openAuthSessionAsync result:", result);

            // Try to obtain the redirect url returned by the OS/browser
            const redirectedUrl = result?.url ?? null;

            // If result.type === 'success' there should be a URL
            if (!redirectedUrl) {
                console.warn("⚠️ No redirect URL returned by openAuthSessionAsync. Trying Linking.getInitialURL()");
                const initial = await Linking.getInitialURL();
                console.log("Linking.getInitialURL():", initial);
            } else {
                console.log("🔁 OAuth flow result URL:", redirectedUrl);
            }

            // The redirect URL will carry tokens in fragment after '#'
            const urlToParse = redirectedUrl || (await Linking.getInitialURL());
            if (!urlToParse) {
                console.warn("⚠️ No URL to parse after OAuth. Aborting.");
                setLoading(false);
                return;
            }

            // extract fragment from url (after '#')
            const hashIndex = urlToParse.indexOf("#");
            const fragment = hashIndex >= 0 ? urlToParse.slice(hashIndex) : urlToParse.split("?")[1] ?? "";
            const parsed = parseFragment(fragment);
            console.log("🔍 Parsed fragment:", parsed);

            const access_token = parsed.access_token;
            const refresh_token = parsed.refresh_token;

            if (!access_token || !refresh_token) {
                console.warn("⚠️ Did not find access_token / refresh_token in redirect. Full URL:", urlToParse);
                setLoading(false);
                return;
            }

            console.log("✅ Got tokens, setting Supabase session...");
            // set session so supabase-js stores session in AsyncStorage
            const { data: setData, error: setError } = await supabase.auth.setSession({
                access_token,
                refresh_token,
            });

            if (setError) {
                console.error("❌ Session setup error:", setError);
                // verbose fallback: try setSession using setAuth? (supabase-js handles this)
                setLoading(false);
                return;
            }

            console.log("🎉 Session set successfully:", setData?.session?.user?.email ?? setData);
            // optional: navigate to your protected route or let AuthProvider detect new session
            // e.g., router.replace("/(tabs)");
        } catch (err) {
            console.error("❌ Google Login error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: isDark ? "#0d0d0d" : "#fafafa" }]}>
            <View style={styles.header}>
                <Image source={logoImage} style={styles.logo} resizeMode="contain" />
                <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>Welcome to GMart</Text>
                <Text style={[styles.subtitle, { color: isDark ? "#aaa" : "#444" }]}>
                    Fast groceries, food & essentials — delivered in 10 minutes ⚡
                </Text>
            </View>

            <TouchableOpacity
                style={[
                    styles.googleButton,
                    { backgroundColor: isDark ? "#1a1a1a" : "#fff", borderColor: isDark ? "#333" : "#ddd" },
                ]}
                onPress={handleGoogleLogin}
                disabled={loading}
                activeOpacity={0.8}
            >
                {loading ? (
                    <ActivityIndicator color="#295e42" />
                ) : (
                    <>
                        <Ionicons name="logo-google" size={22} color="#295e42" />
                        <Text style={[styles.googleText, { color: isDark ? "#fff" : "#000" }]}>Continue with Google</Text>
                    </>
                )}
            </TouchableOpacity>

            <Text style={[styles.disclaimer, { color: isDark ? "#888" : "#777" }]}>
                By continuing, you agree to GMart’s{" "}
                <Text style={{ color: "#295e42", fontWeight: "600" }}>Terms of Service</Text> and{" "}
                <Text style={{ color: "#295e42", fontWeight: "600" }}>Privacy Policy</Text>.
            </Text>

            <Text style={[styles.footer, { color: isDark ? "#666" : "#777" }]}>© 2025 GMart — Made in Gawan</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24, alignItems: "center", justifyContent: "center" },
    header: { alignItems: "center", marginBottom: 60 },
    logo: { width: 120, height: 120, borderRadius: 24, marginBottom: 16 },
    title: { fontSize: 28, fontWeight: "800", letterSpacing: 0.3 },
    subtitle: { fontSize: 15, textAlign: "center", marginTop: 8, lineHeight: 22, paddingHorizontal: 10 },
    googleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        borderWidth: 1,
        borderRadius: 10,
        paddingVertical: 14,
        width: "90%",
        shadowOpacity: 0.05,
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 1 },
    },
    googleText: { fontSize: 16, fontWeight: "600" },
    disclaimer: { fontSize: 13, textAlign: "center", marginTop: 18, lineHeight: 20, paddingHorizontal: 16 },
    footer: { position: "absolute", bottom: 20, textAlign: "center", fontSize: 13, opacity: 0.7 },
});
