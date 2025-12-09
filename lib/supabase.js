// lib/supabase.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || "<YOUR_URL>";
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "<YOUR_ANON_KEY>";

// Debug guard: log early and loudly
console.log("[Supabase Init] Checking environment variables...");
console.log(" • URL:", SUPABASE_URL);
console.log(" • KEY (first 15 chars):", SUPABASE_ANON_KEY ? SUPABASE_ANON_KEY.slice(0,15) + "..." : "MISSING");

const AsyncStorageAdapter = {
  getItem: async (key) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ?? null;
    } catch (e) {
      console.warn("[AsyncStorage] getItem error:", e?.message ?? e);
      return null;
    }
  },
  setItem: async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.warn("[AsyncStorage] setItem error:", e?.message ?? e);
    }
  },
  removeItem: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.warn("[AsyncStorage] removeItem error:", e?.message ?? e);
    }
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorageAdapter,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

// DEBUG auth events
supabase.auth.onAuthStateChange((event, session) => {
  console.log("[Supabase auth event]:", event);
  if (session) {
    try {
      console.log(" -> user:", session.user?.email ?? session.user?.id);
    } catch (e) {
      console.log(" -> user: (failed to read)", e);
    }
  } else {
    console.log(" -> logged out");
  }
});
