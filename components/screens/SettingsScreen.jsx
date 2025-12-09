import { useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

const SettingsMenuItem = ({ icon, title, subtitle, onPress, isLast, isDark, rightElement }) => (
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
        disabled={!onPress}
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
        {rightElement && (
            <View style={styles.rightElement}>
                {rightElement}
            </View>
        )}
        {onPress && (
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
        )}
    </TouchableOpacity>
);

export default function SettingsScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    const handleLanguage = () => {
        Alert.alert("Language", "Select your preferred language")
    };

    const handleCurrency = () => {
        Alert.alert("Currency", "Select your preferred currency");
    };

    const handlePrivacy = () => {
        Alert.alert("Privacy", "View privacy settings");
    };

    const handleSecurity = () => {
        Alert.alert("Security", "Manage security settings");
    };

    const handleHelp = () => {
        router.push('(screens)/Help')
    };

    const handleAbout = () => {
        router.push('(screens)/About')
    };

    return (
        <View style={[
            styles.container,
            {
                backgroundColor: isDark
                    ? "#000"
                    : "#f8f9fa",
            }
        ]}>

            <ScrollView
                style={[styles.scrollView, { paddingTop: 90 }]}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

                {/* Preferences */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                        ⚙️ Preferences
                    </Text>
                    <View style={[
                        styles.sectionCard,
                        {
                            backgroundColor: isDark
                                ? "rgba(18, 18, 18, 0.95)"
                                : "rgba(255, 248, 240, 0.95)",
                            borderColor: isDark
                                ? "rgba(255, 255, 255, 0.1)"
                                : "rgba(0, 0, 0, 0.05)",
                        }
                    ]}>
                        <SettingsMenuItem
                            icon="🌐"
                            title="Language"
                            subtitle="English (US)"
                            onPress={handleLanguage}
                            isDark={isDark}
                        />
                        <SettingsMenuItem
                            icon="💰"
                            title="Currency"
                            subtitle="Indian Rupee (₹)"
                            onPress={handleCurrency}
                            isDark={isDark}
                            isLast={true}
                        />
                    </View>
                </View>

                {/* Privacy & Security */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                        🔒 Privacy & Security
                    </Text>
                    <View style={[
                        styles.sectionCard,
                        {
                            backgroundColor: isDark
                                ? "rgba(18, 18, 18, 0.95)"
                                : "rgba(255, 248, 240, 0.95)",
                            borderColor: isDark
                                ? "rgba(255, 255, 255, 0.1)"
                                : "rgba(0, 0, 0, 0.05)",
                        }
                    ]}>
                        <SettingsMenuItem
                            icon="🛡️"
                            title="Privacy Settings"
                            subtitle="Manage your data"
                            onPress={handlePrivacy}
                            isDark={isDark}
                        />
                        <SettingsMenuItem
                            icon="🔐"
                            title="Security"
                            subtitle="Password and 2FA"
                            onPress={handleSecurity}
                            isDark={isDark}
                            isLast={true}
                        />
                    </View>
                </View>

                {/* Support */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                        💬 Support
                    </Text>
                    <View style={[
                        styles.sectionCard,
                        {
                            backgroundColor: isDark
                                ? "rgba(18, 18, 18, 0.95)"
                                : "rgba(255, 248, 240, 0.95)",
                            borderColor: isDark
                                ? "rgba(255, 255, 255, 0.1)"
                                : "rgba(0, 0, 0, 0.05)",
                        }
                    ]}>
                        <SettingsMenuItem
                            icon="❓"
                            title="Help & Support"
                            subtitle="Get help with your account"
                            onPress={handleHelp}
                            isDark={isDark}
                        />
                        <SettingsMenuItem
                            icon="ℹ️"
                            title="About"
                            subtitle="App version 1.0.0"
                            onPress={handleAbout}
                            isDark={isDark}
                            isLast={true}
                        />
                    </View>
                </View>

                {/* App Info */}
                <View style={[
                    styles.appInfoCard,
                    {
                        backgroundColor: isDark
                            ? "rgba(41, 94, 66, 0.3)"
                            : "#e8f5e9",
                        borderColor: isDark
                            ? "rgba(41, 94, 66, 0.5)"
                            : "rgba(41, 94, 66, 0.15)",
                    }
                ]}>
                    <Text style={[styles.appInfoTitle, { color: isDark ? '#4caf50' : '#2e7d32' }]}>
                        ⚡ QuickMart Delivery
                    </Text>
                    <Text style={[styles.appInfoSubtitle, { color: isDark ? '#aaa' : '#666' }]}>
                        Get your groceries and essentials delivered in just 10 minutes!
                    </Text>
                    <View style={styles.featureRow}>
                        <Text style={[styles.feature, { color: isDark ? '#4caf50' : '#2e7d32' }]}>
                            ✓ Fast Delivery
                        </Text>
                        <Text style={[styles.feature, { color: isDark ? '#4caf50' : '#2e7d32' }]}>
                            ✓ Fresh Products
                        </Text>
                        <Text style={[styles.feature, { color: isDark ? '#4caf50' : '#2e7d32' }]}>
                            ✓ 24/7 Service
                        </Text>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
    },
    scrollView: {
        width: '100%',
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 24,
        paddingHorizontal: 4,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '700',
        marginBottom: 8,
        letterSpacing: 0.3,
    },
    headerSubtitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    section: {
        marginBottom: 24,
        width: '100%',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 12,
        paddingHorizontal: 4,
        letterSpacing: 0.3,
    },
    sectionCard: {
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    menuItemBorder: {
        borderBottomWidth: 1,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    menuIcon: {
        fontSize: 20,
    },
    menuTextContainer: {
        flex: 1,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
        letterSpacing: 0.2,
    },
    menuSubtitle: {
        fontSize: 13,
        fontWeight: '500',
    },
    rightElement: {
        marginRight: 12,
    },
    chevronCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    chevron: {
        fontSize: 18,
        fontWeight: '400',
    },
    deliveryInfo: {
        padding: 12,
        borderRadius: 8,
        margin: 16,
        marginTop: 0,
    },
    deliveryInfoText: {
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
    },
    appInfoCard: {
        borderRadius: 16,
        borderWidth: 1.5,
        padding: 20,
        alignItems: 'center',
        marginTop: 8,
    },
    appInfoTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
    },
    appInfoSubtitle: {
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 12,
        lineHeight: 20,
    },
    featureRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    feature: {
        fontSize: 12,
        fontWeight: '600',
    },
});
