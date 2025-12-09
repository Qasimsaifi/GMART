import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';
import { supabase } from "../../lib/supabase";

const ProfileMenuItem = ({ icon, title, subtitle, onPress, isLast, isDark }) => (
    <TouchableOpacity
        style={[
            styles.menuItem,
            !isLast && styles.menuItemBorder,
            {
                borderBottomColor: isDark
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)"
            }
        ]}
        onPress={onPress}
        activeOpacity={0.7}
    >
        <View style={[
            styles.iconCircle,
            {
                backgroundColor: isDark
                    ? "rgba(41, 94, 66, 0.3)"
                    : "rgba(41, 94, 66, 0.1)"
            }
        ]}>
            <Text style={styles.menuIcon}>{icon}</Text>
        </View>
        <View style={styles.menuTextContainer}>
            <Text style={[styles.menuTitle, { color: isDark ? '#fff' : '#000' }]}>
                {title}
            </Text>
            {subtitle && (
                <Text style={[styles.menuSubtitle, { color: isDark ? '#888' : '#666' }]}>
                    {subtitle}
                </Text>
            )}
        </View>
        <View style={[
            styles.chevronCircle,
            {
                backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.05)"
                    : "rgba(0, 0, 0, 0.03)"
            }
        ]}>
            <Text style={[styles.chevron, { color: isDark ? '#888' : '#666' }]}>›</Text>
        </View>
    </TouchableOpacity>
);

export default function ProfileScreen({ userData }) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();

    const handleEditProfile = () => router.push('(screens)/EditProfile');
    const handleAddresses = () => router.push('(screens)/Address');
    const handleOrders = () => router.push('(tabs)/orders');
    const handleFavorites = () => router.push('(screens)/Favorites');
    const handleLogout = async () => {
        await supabase.auth.signOut();
        console.log("👋 Logged out");
    };
    console.log(userData.phone_number)
    if (!userData) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 16 }}>No user data available</Text>
            </View>
        );
    }

    return (
        <View style={[
            styles.container,
            { backgroundColor: isDark ? "#000" : "#f8f9fa" }
        ]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* --- Header Card --- */}
                <View style={[
                    styles.headerCard,
                    {
                        backgroundColor: isDark
                            ? "rgba(18,18,18,0.95)"
                            : "rgba(255,248,240,0.95)",
                        borderColor: isDark
                            ? "rgba(255,255,255,0.1)"
                            : "rgba(0,0,0,0.05)"
                    }
                ]}>
                    <View style={[
                        styles.gradientOverlay,
                        {
                            backgroundColor: isDark
                                ? "rgba(41,94,66,0.15)"
                                : "rgba(41,94,66,0.04)"
                        }
                    ]} />

                    <View style={styles.profileContent}>
                        {/* Avatar */}
                        <View style={styles.avatarSection}>
                            <View style={styles.avatarWrapper}>
                                <Image
                                    source={{ uri: userData.profile_image_url || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.full_name || 'User') }}
                                    style={styles.avatar}
                                />
                                <View style={styles.verifiedBadge}>
                                    <Text style={styles.verifiedText}>✓</Text>
                                </View>
                            </View>
                        </View>

                        {/* Basic Info */}
                        <View style={styles.userInfoSection}>
                            <Text style={[styles.userName, { color: isDark ? '#fff' : '#000' }]}>
                                {userData.full_name || 'User'}
                            </Text>
                            <Text style={[styles.userEmail, { color: isDark ? '#888' : '#666' }]}>
                                {userData.email || 'No email'}
                            </Text>

                            <Text style={[styles.userEmail, { color: isDark ? '#888' : '#666' }]}>
                                📞 +91 {userData.phone_number || 'No phone number'}
                            </Text>


                            <View style={styles.joinDateContainer}>
                                <Text style={styles.joinDateIcon}>📅</Text>
                                <Text style={[styles.userJoinDate, { color: isDark ? '#888' : '#666' }]}>
                                    Member since {new Date(userData.created_at).toLocaleDateString('en-IN')}
                                </Text>
                            </View>
                        </View>

                        {/* Edit Button */}
                        <TouchableOpacity
                            style={styles.editButton}
                            onPress={handleEditProfile}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.editButtonText}>✏️ Edit Profile</Text>
                        </TouchableOpacity>

                        {/* Orders Card */}
                        <View style={[
                            styles.ordersCard,
                            {
                                backgroundColor: isDark ? "rgba(41,94,66,0.3)" : "#e8f5e9",
                                borderColor: isDark ? "rgba(41,94,66,0.5)" : "rgba(41,94,66,0.15)"
                            }
                        ]}>
                            <View style={styles.ordersContent}>
                                <View style={styles.ordersLeft}>
                                    <Text style={styles.ordersIcon}>📦</Text>
                                    <View>
                                        <Text style={[styles.ordersLabel, { color: isDark ? '#aaa' : '#666' }]}>
                                            Total Orders
                                        </Text>
                                        <Text style={styles.ordersNumber}>{userData.total_orders || 0}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={styles.viewButton}
                                    onPress={handleOrders}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.viewButtonText}>View All ›</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>

                {/* --- Account Section --- */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                        Account Settings
                    </Text>
                    <View style={[
                        styles.sectionCard,
                        {
                            backgroundColor: isDark ? "rgba(18,18,18,0.95)" : "rgba(255,248,240,0.95)",
                            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"
                        }
                    ]}>
                        <ProfileMenuItem
                            icon="👤"
                            title="Personal Information"
                            subtitle="Name, email, phone number"
                            onPress={handleEditProfile}
                            isDark={isDark}
                        />
                        <ProfileMenuItem
                            icon="📍"
                            title="Saved Addresses"
                            subtitle="Manage your addresses"
                            onPress={handleAddresses}
                            isLast={true}
                            isDark={isDark}
                        />
                    </View>
                </View>

                {/* --- Activity Section --- */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                        My Activity
                    </Text>
                    <View style={[
                        styles.sectionCard,
                        {
                            backgroundColor: isDark ? "rgba(18,18,18,0.95)" : "rgba(255,248,240,0.95)",
                            borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"
                        }
                    ]}>
                        <ProfileMenuItem
                            icon="📦"
                            title="Order History"
                            subtitle="View all your orders"
                            onPress={handleOrders}
                            isDark={isDark}
                        />
                        <ProfileMenuItem
                            icon="❤️"
                            title="Favorites"
                            subtitle="Saved items"
                            onPress={handleFavorites}
                            isLast={true}
                            isDark={isDark}
                        />
                    </View>
                </View>

                {/* Logout */}
                <TouchableOpacity
                    style={[
                        styles.logoutButton,
                        {
                            backgroundColor: isDark ? "rgba(244,67,54,0.2)" : "rgba(244,67,54,0.08)",
                            borderColor: isDark ? "rgba(244,67,54,0.4)" : "rgba(244,67,54,0.2)"
                        }
                    ]}
                    onPress={handleLogout}
                    activeOpacity={0.7}
                >
                    <Text style={styles.logoutIcon}>🚪</Text>
                    <Text style={styles.logoutButtonText}>Log Out</Text>
                </TouchableOpacity>

                <View style={{ height: 110 }} />
            </ScrollView>
        </View>
    );
}

// ✅ Use your existing styles block exactly as before

const styles = StyleSheet.create({
    container: { width: '100%', height: '100%' },
    scrollView: { width: '100%' },
    scrollContent: { padding: 15 },
    headerCard: { borderRadius: 16, marginBottom: 24, borderWidth: 1, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    gradientOverlay: { position: 'absolute', top: 0, left: 0, right: 0, height: 120, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
    profileContent: { padding: 24 },
    avatarSection: { alignItems: 'center', marginBottom: 20 },
    avatarWrapper: { position: 'relative' },
    avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 4, borderColor: '#295e42' },
    verifiedBadge: { position: 'absolute', bottom: 2, right: 2, width: 28, height: 28, borderRadius: 14, backgroundColor: '#295e42', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff' },
    verifiedText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
    userInfoSection: { alignItems: 'center', marginBottom: 20, width: '100%' },
    userName: { fontSize: 26, fontWeight: '700', marginBottom: 6, letterSpacing: 0.3, textAlign: 'center' },
    userEmail: { fontSize: 15, fontWeight: '500', marginBottom: 8, textAlign: 'center' },
    joinDateContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    joinDateIcon: { fontSize: 13, marginRight: 6 },
    userJoinDate: { fontSize: 13, fontWeight: '500', textAlign: 'center' },
    editButton: { backgroundColor: '#295e42', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 24, alignItems: 'center', marginBottom: 20, width: '100%' },
    editButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
    ordersCard: { borderRadius: 12, borderWidth: 1.5, padding: 16, width: '100%' },
    ordersContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    ordersLeft: { flexDirection: 'row', alignItems: 'center' },
    ordersIcon: { fontSize: 24, marginRight: 12 },
    ordersLabel: { fontSize: 13, fontWeight: '600', marginBottom: 4 },
    ordersNumber: { fontSize: 24, fontWeight: '700', color: '#295e42' },
    viewButton: { paddingVertical: 6, paddingHorizontal: 10 },
    viewButtonText: { fontSize: 14, fontWeight: '600', color: '#295e42' },
    section: { marginBottom: 24, width: '100%' },
    sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12, paddingHorizontal: 4, letterSpacing: 0.3 },
    sectionCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20 },
    menuItemBorder: { borderBottomWidth: 1 },
    iconCircle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
    menuIcon: { fontSize: 20 },
    // menuTextContainer: { flex: 1 },
    menuTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4, letterSpacing: 0.2 },
    menuSubtitle: { fontSize: 13, fontWeight: '500' },
    chevronCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    chevron: { fontSize: 18, fontWeight: '400' },
    logoutButton: { borderRadius: 12, borderWidth: 1.5, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 8, width: '100%' },
    logoutIcon: { fontSize: 18, marginRight: 10 },
    logoutButtonText: { fontSize: 16, fontWeight: '700', color: '#ff4444', letterSpacing: 0.3 },
});


// const styles = StyleSheet.create({
//     container: {
//         width: '100%',
//         height: '100%',
//     },
//     scrollView: {
//         width: '100%',
//     },
//     scrollContent: {
//         padding: 15,
//     },
//     headerCard: {
//         borderRadius: 16,
//         marginBottom: 24,
//         borderWidth: 1,
//         overflow: 'hidden',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 4,
//         elevation: 3,
//     },
//     gradientOverlay: {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         height: 120,
//         borderTopLeftRadius: 16,
//         borderTopRightRadius: 16,
//     },
//     profileContent: {
//         padding: 24,
//     },
//     avatarSection: {
//         alignItems: 'center',
//         marginBottom: 20,
//     },
//     avatarWrapper: {
//         position: 'relative',
//     },
//     avatar: {
//         width: 100,
//         height: 100,
//         borderRadius: 50,
//         borderWidth: 4,
//         borderColor: '#295e42',
//     },
//     verifiedBadge: {
//         position: 'absolute',
//         bottom: 2,
//         right: 2,
//         width: 28,
//         height: 28,
//         borderRadius: 14,
//         backgroundColor: '#295e42',
//         alignItems: 'center',
//         justifyContent: 'center',
//         borderWidth: 3,
//         borderColor: '#fff',
//     },
//     verifiedText: {
//         color: '#fff',
//         fontSize: 14,
//         fontWeight: 'bold',
//     },
//     userInfoSection: {
//         alignItems: 'center',
//         marginBottom: 20,
//         width: '100%',
//     },
//     userName: {
//         fontSize: 26,
//         fontWeight: '700',
//         marginBottom: 6,
//         letterSpacing: 0.3,
//         textAlign: 'center',
//     },
//     userEmail: {
//         fontSize: 15,
//         fontWeight: '500',
//         marginBottom: 8,
//         textAlign: 'center',
//     },
//     joinDateContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     joinDateIcon: {
//         fontSize: 13,
//         marginRight: 6,
//     },
//     userJoinDate: {
//         fontSize: 13,
//         fontWeight: '500',
//         textAlign: 'center',
//     },
//     editButton: {
//         backgroundColor: '#295e42',
//         borderRadius: 8,
//         paddingVertical: 12,
//         paddingHorizontal: 24,
//         alignItems: 'center',
//         marginBottom: 20,
//         width: '100%',
//     },
//     editButtonText: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: '#fff',
//     },
//     ordersCard: {
//         borderRadius: 12,
//         borderWidth: 1.5,
//         padding: 16,
//         width: '100%',
//     },
//     ordersContent: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//     },
//     ordersLeft: {
//         flexDirection: 'row',
//         alignItems: 'center',
//     },
//     ordersIcon: {
//         fontSize: 24,
//         marginRight: 12,
//     },
//     ordersLabel: {
//         fontSize: 13,
//         fontWeight: '600',
//         marginBottom: 4,
//     },
//     ordersNumber: {
//         fontSize: 24,
//         fontWeight: '700',
//         color: '#295e42',
//     },
//     viewButton: {
//         paddingVertical: 6,
//         paddingHorizontal: 10,
//     },
//     viewButtonText: {
//         fontSize: 14,
//         fontWeight: '600',
//         color: '#295e42',
//     },
//     section: {
//         marginBottom: 24,
//         width: '100%',
//     },
//     sectionTitle: {
//         fontSize: 20,
//         fontWeight: '700',
//         marginBottom: 12,
//         paddingHorizontal: 4,
//         letterSpacing: 0.3,
//     },
//     sectionCard: {
//         borderRadius: 16,
//         borderWidth: 1,
//         overflow: 'hidden',
//         width: '100%',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.08,
//         shadowRadius: 8,
//         elevation: 3,
//     },
//     menuItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingVertical: 16,
//         paddingHorizontal: 20,
//     },
//     menuItemBorder: {
//         borderBottomWidth: 1,
//     },
//     iconCircle: {
//         width: 48,
//         height: 48,
//         borderRadius: 24,
//         alignItems: 'center',
//         justifyContent: 'center',
//         marginRight: 16,
//     },
//     menuIcon: {
//         fontSize: 20,
//     },
//     menuTextContainer: {
//         flex: 1,
//     },
//     menuTitle: {
//         fontSize: 16,
//         fontWeight: '600',
//         marginBottom: 4,
//         letterSpacing: 0.2,
//     },
//     menuSubtitle: {
//         fontSize: 13,
//         fontWeight: '500',
//     },
//     chevronCircle: {
//         width: 32,
//         height: 32,
//         borderRadius: 16,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     chevron: {
//         fontSize: 18,
//         fontWeight: '400',
//     },
//     logoutButton: {
//         borderRadius: 12,
//         borderWidth: 1.5,
//         paddingVertical: 16,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         marginTop: 8,
//         width: '100%',
//     },
//     logoutIcon: {
//         fontSize: 18,
//         marginRight: 10,
//     },
//     logoutButtonText: {
//         fontSize: 16,
//         fontWeight: '700',
//         color: '#ff4444',
//         letterSpacing: 0.3,
//     },
// });
