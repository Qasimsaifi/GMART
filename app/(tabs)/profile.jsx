import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import ProfileScreen from '../../components/screens/ProfileScreen';
import { supabase } from '../../lib/supabase';

const Profile = () => {
    const [profileData, setProfileData] = useState(null);
    const [userEmail, setUserEmail] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // ✅ Get logged-in user from Supabase Auth
                const { data: { user }, error: userError } = await supabase.auth.getUser();

                if (userError || !user) {
                    console.warn('❌ No user found or not logged in', userError);
                    setLoading(false);
                    return;
                }

                console.log('🧍‍♂️ Logged-in user ID:', user.id);

                // ✅ Save email separately (since it's not in profiles)
                setUserEmail(user.email);

                // ✅ Fetch profile data from "profiles" table
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('user_id', user.id)
                    .single();

                if (error) {
                    console.warn('⚠️ Error fetching profile:', error.message);
                } else {
                    console.log('🧩 Raw profile data:', data);

                    const profile = Array.isArray(data) ? data[0] : data;

                    if (!profile) {
                        console.warn('⚠️ No profile found for user.');
                    } else {
                        console.log('✅ Profile loaded:', profile.full_name);
                        setProfileData(profile);
                    }
                }
            } catch (e) {
                console.error('💥 Unexpected Supabase fetch error:', e);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#295e42" />
                <Text style={{ marginTop: 10, color: '#555' }}>Loading profile...</Text>
            </View>
        );
    }

    if (!profileData) {
        return (
            <View style={styles.loaderContainer}>
                <Text style={{ color: '#000' }}>No profile found or not logged in.</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <ProfileScreen userData={{ ...profileData, email: userEmail }} />
        </View>
    );
};

export default Profile;

const styles = StyleSheet.create({
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
