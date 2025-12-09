// app/auth-callback.jsx
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { supabase } from "../lib/supabase";

WebBrowser.maybeCompleteAuthSession();

export default function AuthCallback() {
    const router = useRouter();

    useEffect(() => {
        const handle = async () => {
            console.log("🔁 Handling OAuth callback (auth-callback screen)");
            // Grab initial URL (the deep link) and parse access tokens if present
            try {
                const initial = await Linking.getInitialURL();
                console.log("Linking.getInitialURL():", initial);
                const url = initial ?? "";

                if (!url) {
                    console.warn("No initial URL found on auth-callback");
                    router.replace("/login");
                    return;
                }

                const hashIndex = url.indexOf("#");
                const fragment = hashIndex >= 0 ? url.slice(hashIndex) : url.split("?")[1] ?? "";
                const params = new URLSearchParams(fragment.startsWith("#") ? fragment.slice(1) : fragment);
                const access_token = params.get("access_token");
                const refresh_token = params.get("refresh_token");

                if (!access_token || !refresh_token) {
                    console.warn("No tokens present in deep link. Redirecting to login.");
                    router.replace("/login");
                    return;
                }

                console.log("✅ Got tokens from deep link, setting supabase session...");
                const { data, error } = await supabase.auth.setSession({
                    access_token,
                    refresh_token,
                });

                if (error) {
                    console.error("setSession error on auth-callback:", error);
                    router.replace("/login");
                    return;
                }

                console.log("🎉 Session set via auth-callback. User:", data?.session?.user?.email);
                router.replace("/(tabs)");
            } catch (e) {
                console.error("auth-callback handling error:", e);
                router.replace("/login");
            }
        };

        handle();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
            <ActivityIndicator size="large" color="#295e42" />
            <Text style={{ marginTop: 10, color: "#444" }}>Completing sign in...</Text>
        </View>
    );
}
