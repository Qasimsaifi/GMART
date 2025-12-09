import { FontAwesome5, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from "react-native";

const HelpSupportScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const handleEmail = () => {
        Linking.openURL("mailto:support@gmart.app");
    };

    const handlePhone = () => {
        Linking.openURL("tel:+911234567890"); // replace with real support number
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? "#0d0d0d" : "#fafafa" },
            ]}
        >
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* HEADER */}
                <View style={styles.header}>
                    <Image
                        source={require("../../assets/images/logo.png")}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
                        Help & Support
                    </Text>
                    <Text style={[styles.subtitle, { color: isDark ? "#aaa" : "#444" }]}>
                        We're here to help you, anytime ⚡
                    </Text>
                </View>

                {/* Divider */}
                <View
                    style={[
                        styles.separator,
                        { backgroundColor: isDark ? "#1f1f1f" : "#d9d9d9" },
                    ]}
                />

                {/* INTRO */}
                <Text style={[styles.intro, { color: isDark ? "#ccc" : "#333" }]}>
                    Welcome to <Text style={{ color: "#295e42", fontWeight: "600" }}>GMart Support</Text>.
                    Whether you’re facing an issue, need to track an order, or just have a question — we’re always ready to help.
                </Text>

                {/* CONTACT OPTIONS */}
                <SectionHeader
                    icon={<Ionicons name="chatbubbles-outline" size={20} color="#295e42" />}
                    title="Get in Touch"
                    isDark={isDark}
                />

                <TouchableOpacity style={styles.option} onPress={handleEmail}>
                    <Ionicons name="mail-outline" size={20} color="#295e42" />
                    <Text style={[styles.optionText, { color: isDark ? "#ddd" : "#222" }]}>
                        Email us at <Text style={{ color: "#295e42" }}>support@gmart.app</Text>
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.option} onPress={handlePhone}>
                    <Ionicons name="call-outline" size={20} color="#295e42" />
                    <Text style={[styles.optionText, { color: isDark ? "#ddd" : "#222" }]}>
                        Call our helpline: <Text style={{ color: "#295e42" }}>+91 12345 67890</Text>
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.option}>
                    <Ionicons name="chatbox-ellipses-outline" size={20} color="#295e42" />
                    <Text style={[styles.optionText, { color: isDark ? "#ddd" : "#222" }]}>
                        Chat with our support team (Coming soon)
                    </Text>
                </TouchableOpacity>

                {/* Divider */}
                <View
                    style={[
                        styles.separator,
                        { backgroundColor: isDark ? "#1f1f1f" : "#d9d9d9", marginTop: 18 },
                    ]}
                />

                {/* COMMON TOPICS */}
                <SectionHeader
                    icon={<MaterialCommunityIcons name="help-circle-outline" size={20} color="#295e42" />}
                    title="Common Help Topics"
                    isDark={isDark}
                />

                <Feature
                    icon={<FontAwesome5 name="box" size={16} color="#295e42" />}
                    text="Track or manage your orders"
                    isDark={isDark}
                />
                <Feature
                    icon={<FontAwesome5 name="money-bill" size={16} color="#295e42" />}
                    text="Payment or refund issues"
                    isDark={isDark}
                />
                <Feature
                    icon={<MaterialCommunityIcons name="truck-delivery-outline" size={18} color="#295e42" />}
                    text="Delivery delays or missing items"
                    isDark={isDark}
                />
                <Feature
                    icon={<MaterialCommunityIcons name="food-apple-outline" size={18} color="#295e42" />}
                    text="Product quality or freshness issues"
                    isDark={isDark}
                />
                <Feature
                    icon={<Ionicons name="person-circle-outline" size={18} color="#295e42" />}
                    text="Account, address, or app problems"
                    isDark={isDark}
                />

                {/* FEEDBACK */}
                <SectionHeader
                    icon={<MaterialCommunityIcons name="comment-quote-outline" size={20} color="#295e42" />}
                    title="Feedback & Suggestions"
                    isDark={isDark}
                />
                <Text style={[styles.text, { color: isDark ? "#bbb" : "#444" }]}>
                    We’d love to hear your thoughts!
                    Share feedback, report bugs, or suggest improvements — your voice helps us make GMart better for everyone.
                </Text>

                <TouchableOpacity
                    style={[
                        styles.feedbackButton,
                        { backgroundColor: "#295e42" },
                    ]}
                    onPress={handleEmail}
                >
                    <Text style={styles.feedbackButtonText}>Send Feedback</Text>
                </TouchableOpacity>

                {/* FOOTER */}
                <View
                    style={[
                        styles.separator,
                        { backgroundColor: isDark ? "#1f1f1f" : "#d9d9d9", marginTop: 30 },
                    ]}
                />
                <Text
                    style={[
                        styles.footer,
                        { color: isDark ? "#777" : "#777" },
                    ]}
                >
                    © 2025 GMart — Always here to help ❤️
                </Text>
            </ScrollView>
        </View>
    );
};

// Section Header
const SectionHeader = ({ icon, title, isDark }) => (
    <View style={styles.sectionHeader}>
        {icon}
        <Text style={[styles.sectionTitle, { color: isDark ? "#fff" : "#000" }]}>
            {title}
        </Text>
    </View>
);

// Feature Item
const Feature = ({ icon, text, isDark }) => (
    <View style={styles.featureRow}>
        {icon}
        <Text style={[styles.featureText, { color: isDark ? "#bbb" : "#333" }]}>
            {text}
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 80 },
    header: { alignItems: "center", marginBottom: 24 },
    logo: {
        width: 80,
        height: 80,
        marginBottom: 8,
        borderRadius: 16,
    },
    title: {
        fontSize: 30,
        fontWeight: "800",
        letterSpacing: 0.4,
    },
    subtitle: {
        fontSize: 15,
        fontWeight: "500",
        marginTop: 6,
        textAlign: "center",
    },
    separator: {
        height: 1,
        width: "100%",
        opacity: 0.6,
        marginVertical: 20,
    },
    intro: {
        fontSize: 15.5,
        lineHeight: 24,
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 20,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
    },
    text: {
        fontSize: 15,
        lineHeight: 23,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 10,
    },
    optionText: {
        fontSize: 15,
    },
    featureRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 8,
    },
    featureText: {
        fontSize: 15,
        lineHeight: 22,
    },
    feedbackButton: {
        marginTop: 18,
        alignSelf: "center",
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 8,
    },
    feedbackButtonText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
    },
    footer: {
        textAlign: "center",
        fontSize: 13,
        marginTop: 20,
        opacity: 0.7,
    },
});

export default HelpSupportScreen;
