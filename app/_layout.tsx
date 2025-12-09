import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import * as Linking from "expo-linking";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, useColorScheme, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthProvider";
import { supabase } from "../lib/supabase";

SplashScreen.preventAutoHideAsync().catch(() => { });

function RedirectHandler({ onReady }) {
    useEffect(() => {
        const processRedirect = async () => {
            const url = await Linking.getInitialURL();
            if (!url || !url.startsWith("gmart://auth-callback")) {
                onReady();
                return;
            }

            console.log("🔁 Redirect detected, processing session...");
            const hash = url.split("#")[1];
            if (!hash) return onReady();

            const params = new URLSearchParams(hash);
            const access_token = params.get("access_token");
            const refresh_token = params.get("refresh_token");

            if (!access_token || !refresh_token) {
                console.warn("⚠️ Missing tokens in redirect URL");
                return onReady();
            }

            const { data, error } = await supabase.auth.setSession({
                access_token,
                refresh_token,
            });

            if (error) {
                console.error("❌ setSession failed:", error.message);
            } else {
                console.log("✅ Session established before app mount for:", data.session.user.email);
            }

            // tiny delay to ensure session persisted
            setTimeout(onReady, 400);
        };

        processRedirect();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <ActivityIndicator size="large" color="#295e42" />
        </View>
    );
}

// 🔹 Manages route protection
function NavigationController() {
    const { user, loading } = useAuth();
    const [initialRender, setInitialRender] = useState(true);
    const router = require("expo-router").useRouter();
    const segments = require("expo-router").useSegments();

    useEffect(() => {
        if (loading) return;

        const inLogin = segments[0] === "login";

        if (!user && !inLogin) {
            console.log("🚫 Not logged in → /login");
            router.replace("/login");
        } else if (user && inLogin) {
            console.log("✅ Logged in → home");
            router.replace("/(tabs)");
        }

        const hide = async () => {
            try {
                await SplashScreen.hideAsync();
            } catch { }
            setInitialRender(false);
        };
        hide();
    }, [loading, user]);

    if (initialRender || loading) return null;

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(screens)" />
            <Stack.Screen name="login" />
            <Stack.Screen name="auth-callback" />
        </Stack>
    );
}

export default function RootLayout() {
    const [ready, setReady] = useState(false);
    const scheme = useColorScheme();

    if (!ready) {
        return (
            <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
                <RedirectHandler onReady={() => setReady(true)} />
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
            <AuthProvider>
                <NavigationController />
            </AuthProvider>
        </ThemeProvider>
    );
}
