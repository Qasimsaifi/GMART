import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';

function ScreensLayout() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <Stack
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: isDark ? '#121212' : '#fff',
                },
                headerTintColor: isDark ? '#fff' : '#000',
                headerTitleStyle: {
                    fontWeight: '600',
                    fontSize: 18,
                },
                headerShadowVisible: false,
                contentStyle: {
                    backgroundColor: isDark ? '#000' : '#fff',
                },
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen
                name="ProductDetails"
                options={{
                    headerShown: true,
                    title: "PRODUCT DETAILS",
                    headerTitleAlign: 'center',
                    headerTransparent: true,


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
            <Stack.Screen
                name="Products"
                options={{
                    headerShown: true,
                    title: "ALL PRODUCTS",
                    headerTitleAlign: 'center',
                    headerTransparent: true,


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.55)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
            <Stack.Screen
                name="CategoryProducts"
                options={{
                    headerShown: true,
                    title: "",
                    headerTitleAlign: 'center',
                    headerTransparent: true,


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.55)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
            <Stack.Screen
                name="Settings"
                options={{
                    headerShown: true,

                    title: "Settings",
                    headerTitleAlign: 'center',
                    headerTransparent: true,


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '500',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
            <Stack.Screen
                name="Search"

                options={{
                    headerShown: false,
                    animation: 'slide_from_bottom',
                    title: "",
                    headerTitleAlign: 'center',


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.55)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '500',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
            <Stack.Screen
                name="Checkout"
                options={{
                    headerShown: true,

                    title: "Settings",
                    headerTitleAlign: 'center',
                    headerTransparent: true,


                    headerBlurEffect: isDark ? 'dark' : 'light',
                    headerStyle: {
                        height: 110,
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.75)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderBottomWidth: 1,
                        borderBottomColor: isDark
                            ? "rgba(255, 255, 255, 0.98)"
                            : "rgba(0, 0, 0, 0.95)",
                    },
                    headerTitleStyle: {
                        fontWeight: '500',
                        fontSize: 20,
                        color: isDark ? '#fff' : '#000',
                    },
                }}
            />
        </Stack>
    );
}

export default ScreensLayout;
