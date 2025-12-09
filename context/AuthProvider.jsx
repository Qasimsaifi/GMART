// context/AuthProvider.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext({
    session: null,
    user: null,
    loading: true,
});

export const AuthProvider = ({ children }) => {
    const [session, setSession] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        const init = async () => {
            console.log("🚀 AuthProvider: fetching existing session...");
            setLoading(true);
            try {
                const { data, error } = await supabase.auth.getSession();
                if (error) console.warn("AuthProvider getSession error:", error);
                if (!active) return;

                if (data?.session) {
                    console.log("✅ Restored session:", {
                        email: data.session.user?.email,
                        id: data.session.user?.id,
                    });
                    setSession(data.session);
                    setUser(data.session.user);
                } else {
                    console.log("⚠️ No saved session found.");
                }
            } catch (err) {
                console.error("AuthProvider init error:", err);
            } finally {
                if (active) setLoading(false);
            }
        };

        init();

        const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
            console.log("🔁 Auth state changed:", event);
            if (session) {
                console.log(" -> session.user:", session.user?.email ?? session.user?.id);
            } else {
                console.log(" -> no session");
            }
            if (active) {
                setSession(session ?? null);
                setUser(session?.user ?? null);
            }
        });

        return () => {
            active = false;
            try {
                listener.subscription.unsubscribe();
            } catch (e) { }
        };
    }, []);

    // convenience: print session on demand
    const dump = () => {
        console.log("AuthProvider.dump -> session:", JSON.stringify(session, null, 2));
    };

    return (
        <AuthContext.Provider value={{ session, user, loading, dump }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
