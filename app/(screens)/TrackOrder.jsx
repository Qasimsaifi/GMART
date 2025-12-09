import {
    Ionicons,
    MaterialCommunityIcons
} from "@expo/vector-icons";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useColorScheme,
} from "react-native";

const TrackOrderScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    // Example order data (replace with real data later)
    const order = {
        id: "GMART-45231",
        eta: "10 mins",
        status: 2, // 0: Accepted, 1: Packed, 2: Out for Delivery, 3: Delivered
    };

    const steps = [
        { icon: "cart-outline", label: "Order Placed" },
        { icon: "cube-outline", label: "Packed" },
        { icon: "bike-fast", label: "Out for Delivery" },
        { icon: "home-outline", label: "Delivered" },
    ];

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
                    <Ionicons name="cube-outline" size={40} color="#295e42" />
                    <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
                        Track Your Order
                    </Text>
                    <Text style={[styles.subtitle, { color: isDark ? "#aaa" : "#444" }]}>
                        Stay updated on your order’s journey ⚡
                    </Text>
                </View>

                {/* ORDER INFO */}
                <View style={styles.orderInfo}>
                    <Text style={[styles.orderId, { color: isDark ? "#fff" : "#000" }]}>
                        Order ID: <Text style={{ color: "#295e42" }}>{order.id}</Text>
                    </Text>
                    <Text style={[styles.orderEta, { color: isDark ? "#ccc" : "#444" }]}>
                        Estimated Delivery:{" "}
                        <Text style={{ color: "#295e42", fontWeight: "700" }}>
                            {order.eta}
                        </Text>
                    </Text>
                </View>

                {/* SEPARATOR */}
                <View
                    style={[
                        styles.separator,
                        { backgroundColor: isDark ? "#1f1f1f" : "#d9d9d9" },
                    ]}
                />

                {/* STATUS TRACKER */}
                <View style={styles.statusContainer}>
                    {steps.map((step, index) => (
                        <View key={index} style={styles.statusStep}>
                            <MaterialCommunityIcons
                                name={step.icon}
                                size={24}
                                color={
                                    index <= order.status
                                        ? "#295e42"
                                        : isDark
                                            ? "#555"
                                            : "#ccc"
                                }
                            />
                            <View style={{ flex: 1 }}>
                                <Text
                                    style={[
                                        styles.statusLabel,
                                        {
                                            color:
                                                index <= order.status
                                                    ? "#295e42"
                                                    : isDark
                                                        ? "#777"
                                                        : "#999",
                                        },
                                    ]}
                                >
                                    {step.label}
                                </Text>
                            </View>
                            {index < steps.length - 1 && (
                                <View
                                    style={[
                                        styles.statusLine,
                                        {
                                            backgroundColor:
                                                index < order.status
                                                    ? "#295e42"
                                                    : isDark
                                                        ? "#333"
                                                        : "#ddd",
                                        },
                                    ]}
                                />
                            )}
                        </View>
                    ))}
                </View>

                {/* LIVE MAP PLACEHOLDER */}
                <View
                    style={[
                        styles.mapPlaceholder,
                        {
                            backgroundColor: isDark ? "#151515" : "#eaeaea",
                            borderColor: isDark ? "#222" : "#ccc",
                        },
                    ]}
                >
                    <MaterialCommunityIcons
                        name="map-marker-distance"
                        size={80}
                        color="#295e42"
                    />
                    <Text
                        style={[
                            styles.mapText,
                            { color: isDark ? "#888" : "#555" },
                        ]}
                    >
                        Live delivery tracking will appear here
                    </Text>
                </View>

                {/* TIPS */}
                <View style={styles.sectionHeader}>
                    <Ionicons name="information-circle-outline" size={20} color="#295e42" />
                    <Text
                        style={[styles.sectionTitle, { color: isDark ? "#fff" : "#000" }]}
                    >
                        Order Tips
                    </Text>
                </View>
                <Text style={[styles.tipText, { color: isDark ? "#aaa" : "#444" }]}>
                    • Keep your phone nearby for delivery updates.{"\n"}
                    • Make sure your address details are correct.{"\n"}
                    • For cash orders, prepare the exact amount.{"\n"}
                    • For any issue, visit Help & Support.
                </Text>

                {/* BUTTONS */}
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#295e42" }]}>
                    <Ionicons name="help-buoy-outline" size={18} color="#fff" />
                    <Text style={styles.actionButtonText}>Need Help?</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.actionButton, { borderColor: "#295e42", borderWidth: 1 }]}>
                    <Ionicons name="receipt-outline" size={18} color="#295e42" />
                    <Text style={[styles.actionButtonText, { color: "#295e42" }]}>View Invoice</Text>
                </TouchableOpacity>

                {/* FOOTER */}
                <View
                    style={[
                        styles.separator,
                        { backgroundColor: isDark ? "#1f1f1f" : "#d9d9d9", marginTop: 30 },
                    ]}
                />
                <Text style={[styles.footer, { color: isDark ? "#777" : "#777" }]}>
                    © 2025 GMart — Delivering faster every day ⚡
                </Text>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 80 },

    header: { alignItems: "center", marginBottom: 20 },
    title: { fontSize: 28, fontWeight: "800" },
    subtitle: { fontSize: 15, textAlign: "center", marginTop: 4 },

    orderInfo: { marginBottom: 16 },
    orderId: { fontSize: 16, fontWeight: "600" },
    orderEta: { fontSize: 14, marginTop: 4 },

    separator: { height: 1, opacity: 0.6, marginVertical: 20 },

    statusContainer: { marginVertical: 10 },
    statusStep: {
        flexDirection: "row",
        alignItems: "center",
        position: "relative",
        marginBottom: 20,
    },
    statusLabel: { fontSize: 15, fontWeight: "600" },
    statusLine: {
        position: "absolute",
        left: 11,
        bottom: -14,
        width: 2,
        height: 20,
    },

    mapPlaceholder: {
        height: 200,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
        marginBottom: 20,
    },
    mapText: { fontSize: 14, marginTop: 6 },

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 10,
    },
    sectionTitle: { fontSize: 18, fontWeight: "700" },

    tipText: { fontSize: 14.5, lineHeight: 22 },

    actionButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 12,
    },
    actionButtonText: { fontSize: 15, fontWeight: "700", color: "#fff" },

    footer: { textAlign: "center", fontSize: 13, opacity: 0.7 },
});

export default TrackOrderScreen;
