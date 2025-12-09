import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Categories from '../Categories';
import FilterSection from "../FilterSection";
import HomeCarousel from '../home-carousel';
import TrendingSection from "../Trendings";

const HomeScreens = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#FFFFFF' }]}>
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ backgroundColor: isDark ? '#000' : '#FFFFFF' }}
            >
                <View style={styles.carouselContainer}>
                    <HomeCarousel />
                </View>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginHorizontal: 10, // optional
                }}>
                    <Text style={[styles.categoriesHeading, { color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'grey' }]}>
                        EXPLORE CATEGORIES
                    </Text>

                    <TouchableOpacity onPress={() => router.push('(screens)/Products')} >
                        <Text style={[styles.categoriesHeading, { color: isDark ? '#fff' : '#000', opacity: 0.4, paddingRight: 10, textDecorationLine: "underline", fontSize: 14 }]}>Show All <Ionicons
                            name="arrow-forward-outline"
                            size={14}
                            color={isDark ? '#fff' : '#000'}
                            style={{ textDecorationLine: "none" }}
                        /></Text>


                    </TouchableOpacity>
                </View>

                <Categories style={styles.categories} />
                <TrendingSection />
                <Text style={[styles.categoriesHeading, { color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'grey' }]}>
                    SHOP BY BUDGET
                </Text>
                <FilterSection />
                <Text style={styles.emptyHeading}></Text>
            </ScrollView>
        </View>
    )
}

export default HomeScreens

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    carouselContainer: {
        height: 230,
    },
    scrollView: {
        flex: 1,
        zIndex: 9999,
    },
    emptyHeading: {
        paddingBottom: 70
    },
    categoriesHeading: {
        fontSize: 18,
        fontWeight: "500",
        opacity: 0.5,
        paddingLeft: 15,
        paddingTop: 30,
    },
})
