// components/social-auth-buttons/GoogleSignInButton.jsx
import { Ionicons } from "@expo/vector-icons";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { supabase } from "../../lib/supabase";

WebBrowser.maybeCompleteAuthSession();

export default function GoogleSignInButton() {
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        try {
            setLoading(true);

            const redirectTo = AuthSession.makeRedirectUri({
                scheme: "gmart",
                path: "auth-callback",
            });

            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: { redirectTo },
            });

            if (error) throw error;

            if (data?.url) {
                console.log("🌐 Opening Google auth...");
                await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
            }
        } catch (err) {
            console.error("❌ Google login failed:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <TouchableOpacity
            style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderRadius: 10,
                paddingVertical: 14,
                paddingHorizontal: 24,
                borderColor: "#ddd",
            }}
            onPress={handleLogin}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="#295e42" />
            ) : (
                <>
                    <Ionicons name="logo-google" size={22} color="#295e42" />
                    <Text style={{ marginLeft: 10, fontWeight: "600", fontSize: 16 }}>
                        Continue with Google
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
}
