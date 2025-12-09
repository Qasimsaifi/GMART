import {
    Entypo,
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";

const AboutScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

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
                    {/* <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
                        GMart
                    </Text> */}
                    <Text style={[styles.subtitle, { color: isDark ? "#aaa" : "#444" }]}>
                        Gawan’s Own 10-Minute Delivery App ⚡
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
                <Text
                    style={[
                        styles.intro,
                        { color: isDark ? "#ccc" : "#333" },
                    ]}
                >
                    GMart is a fast, local delivery service designed especially for{" "}
                    <Text style={{ fontWeight: "600", color: "#295e42" }}>
                        Gawan, Sambhal (U.P.)
                    </Text>
                    . We deliver groceries, vegetables, fruits, daily essentials, and even
                    fast food — right to your doorstep within minutes.{"\n\n"}
                    Our goal is to make shopping simple, fast, and reliable — with no
                    waiting, no traffic, and no compromise on freshness.
                </Text>

                {/* WHO WE ARE */}
                <SectionHeader
                    icon={<Ionicons name="people-outline" size={20} color="#295e42" />}
                    title="Who We Are"
                    isDark={isDark}
                />
                <Text
                    style={[
                        styles.text,
                        { color: isDark ? "#bbb" : "#444" },
                    ]}
                >
                    GMart is proudly built by{" "}
                    <Text style={{ color: "#295e42", fontWeight: "600" }}>
                        Kasim Saifi
                    </Text>{" "}
                    and{" "}
                    <Text style={{ color: "#295e42", fontWeight: "600" }}>
                        Sameer Salmani
                    </Text>
                    , two friends who wanted to bring the convenience of modern delivery
                    apps to their hometown.{"\n\n"}We’re passionate about solving local
                    problems — connecting nearby shops, vendors, and customers through one
                    seamless platform.
                </Text>

                {/* WHAT MAKES US DIFFERENT */}
                <SectionHeader
                    icon={
                        <MaterialCommunityIcons
                            name="lightning-bolt-outline"
                            size={20}
                            color="#295e42"
                        />
                    }
                    title="What Makes Us Different"
                    isDark={isDark}
                />
                <Feature
                    icon={<MaterialCommunityIcons name="timer-sand" size={18} color="#295e42" />}
                    text="10-Minute Delivery across Gawan"
                    isDark={isDark}
                />
                <Feature
                    icon={<MaterialCommunityIcons name="food-apple-outline" size={18} color="#295e42" />}
                    text="Fresh & Local Products from trusted shops"
                    isDark={isDark}
                />
                <Feature
                    icon={<FontAwesome5 name="tags" size={15} color="#295e42" />}
                    text="Affordable Prices & Daily Offers"
                    isDark={isDark}
                />
                <Feature
                    icon={<MaterialCommunityIcons name="bike-fast" size={18} color="#295e42" />}
                    text="Fast, Friendly, and Reliable Service"
                    isDark={isDark}
                />
                <Feature
                    icon={<Ionicons name="heart-outline" size={18} color="#295e42" />}
                    text="Made in Gawan, for Gawan"
                    isDark={isDark}
                />

                {/* MISSION */}
                <SectionHeader
                    icon={<MaterialCommunityIcons name="leaf-outline" size={20} color="#295e42" />}
                    title="Our Mission"
                    isDark={isDark}
                />
                <Text
                    style={[
                        styles.text,
                        { color: isDark ? "#bbb" : "#444" },
                    ]}
                >
                    To empower local businesses and bring the entire town’s marketplace
                    online — one fast delivery at a time.
                </Text>

                {/* CONTACT */}
                <SectionHeader
                    icon={<Entypo name="phone" size={20} color="#295e42" />}
                    title="Get in Touch"
                    isDark={isDark}
                />
                <Feature
                    icon={<Ionicons name="mail-outline" size={18} color="#295e42" />}
                    text="support@gmart.app"
                    isDark={isDark}
                />
                <Feature
                    icon={<Ionicons name="location-outline" size={18} color="#295e42" />}
                    text="Gawan, Sambhal, Uttar Pradesh"
                    isDark={isDark}
                />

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
                    © 2025 GMart — Made with ❤️ in Gawan
                </Text>
            </ScrollView>
        </View>
    );
};

// Section header line
const SectionHeader = ({ icon, title, isDark }) => (
    <View style={styles.sectionHeader}>
        {icon}
        <Text
            style={[
                styles.sectionTitle,
                { color: isDark ? "#fff" : "#000" },
            ]}
        >
            {title}
        </Text>
    </View>
);

// Feature item
const Feature = ({ icon, text, isDark }) => (
    <View style={styles.featureRow}>
        {icon}
        <Text
            style={[
                styles.featureText,
                { color: isDark ? "#bbb" : "#333" },
            ]}
        >
            {text}
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 80 },

    // Header
    header: {
        alignItems: "center",
        marginBottom: 24,
    },
    logo: {
        width: 90,
        height: 90,
        marginBottom: 10,
        borderRadius: 16,
    },
    title: {
        fontSize: 34,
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
        marginBottom: 10,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 24,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
    },
    text: {
        fontSize: 15,
        lineHeight: 23,
    },
    featureRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 6,
    },
    featureText: {
        fontSize: 15,
        lineHeight: 22,
    },
    footer: {
        textAlign: "center",
        fontSize: 13,
        marginTop: 20,
        opacity: 0.7,
    },
});

export default AboutScreen;
