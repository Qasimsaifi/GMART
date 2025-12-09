import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Tabs, useRouter } from "expo-router";
import { Platform, View } from "react-native";

const logoImage = require("../../assets/images/logo.png");

export default function TabLayout() {
    const colorScheme = useColorScheme();
    const router = useRouter();
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#295e42",
                tabBarInactiveTintColor: colorScheme === 'dark' ? "#fff" : "#000",
                headerShown: true,
                headerStyle: {
                    backgroundColor: "#000"
                },
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    paddingVertical: 20,
                },
                tabBarStyle: Platform.select({
                    ios: {
                        position: "absolute",
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.85)"
                            : "rgba(255, 248, 240, 0.85)",
                        borderTopWidth: 0,
                        height: 80,
                        paddingTop: 0,
                        paddingBottom: 0,
                        paddingHorizontal: 10,
                        marginBottom: 20,
                        marginHorizontal: 10,
                        borderRadius: 40,
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.2,
                        shadowRadius: 4,
                        overflow: 'hidden',
                    },
                    android: {
                        position: "absolute",
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.85)"
                            : "rgba(255, 248, 240, 0.75)",
                        elevation: 8,
                        height: 80,
                        paddingTop: 0,
                        paddingBottom: 0,
                        paddingHorizontal: 10,
                        marginBottom: 20,
                        marginHorizontal: 10,
                        borderRadius: 40,
                        borderWidth: 1,
                        borderColor: colorScheme === 'dark'
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.05)",
                        overflow: 'hidden',
                    },
                    default: {
                        position: "absolute",
                        backgroundColor: "rgba(255, 248, 240, 0.9)",
                        height: 80,
                        paddingVertical: 0,
                        paddingHorizontal: 10,
                        marginBottom: 20,
                        marginHorizontal: 10,
                        borderRadius: 40,
                    },
                }),
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "500",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "GMART",
                    headerTitleAlign: 'center',
                    headerLeft: () => (
                        <View style={{ width: 70, alignItems: 'center' }}>
                            <Image
                                source={logoImage}
                                style={{ width: 40, height: 40, contentFit: "contain" }}
                            />
                        </View>
                    ),
                    headerBlurEffect: true,
                    headerStyle: {
                        height: 110,
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.95)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderBottomWidth: 1,
                        borderBottomColor: colorScheme === 'dark'
                            ? "rgba(255, 255, 255, 0.08)"
                            : "rgba(0, 0, 0, 0.05)",
                    },
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: 20,
                        color: colorScheme === 'dark' ? '#fff' : '#000',
                    },
                    headerRight: () => (
                        <View style={{ width: 70, alignItems: 'center' }}>
                            <Ionicons
                                name="search"
                                size={30}
                                color="#295e42"
                                onPress={() => router.push('(screens)/Search',)}
                            />
                        </View>
                    ),
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "home" : "home-outline"}
                            size={30}
                            color={color}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="orders"
                options={{
                    title: "Your Orders",
                    headerTitleAlign: "center",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "receipt" : "receipt-outline"}
                            size={30}
                            color={color}
                        />
                    ),
                    headerStyle: {
                        height: 110,
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.95)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderWidth: 1,
                        borderColor: colorScheme === 'dark'
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.05)",
                    },
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: "cart",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "cart" : "cart-outline"}
                            size={30}
                            color={color}
                        />
                    ),
                    headerTitle: "Your Cart",
                    headerTitleAlign: "center",
                    headerStyle: {
                        height: 110,
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.95)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderBottomWidth: 1,
                        borderBottomColor: colorScheme === 'dark'
                            ? "rgba(255, 255, 255, 0.08)"
                            : "rgba(0, 0, 0, 0.05)",
                    },
                }}
            />
            <Tabs.Screen
                name="profile"

                options={{
                    title: "Your Profile",
                    headerTitleAlign: "center",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "person" : "person-outline"}
                            size={30}
                            color={color}
                        />
                    ),
                    headerRight: () => (
                        <View style={{ width: 70, alignItems: 'center' }}>
                            <Ionicons
                                name="settings-outline"
                                size={30}
                                color="#295e42"
                                onPress={() => router.push('(screens)/Settings')}
                            />
                        </View>
                    ),
                    headerStyle: {
                        height: 110,
                        backgroundColor: colorScheme === 'dark'
                            ? "rgba(18, 18, 18, 0.95)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderWidth: 1,
                        borderColor: colorScheme === 'dark'
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.05)",
                    },
                }}
            />
        </Tabs>
    );
}
