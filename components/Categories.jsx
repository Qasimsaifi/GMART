import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from 'react-native';
import CategoryCard from './CategoryCard';

const Categories = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();

    const handleCardPress = (title) => {
        router.push(`(screens)/CategoryProducts/${title}`)
    };

    // Theme colors
    const cardBg = isDark ? "rgba(18, 18, 18, 0.65)" : "#FFFFFF";
    const textColor = isDark ? '#FFF8F0' : '#333333';

    const categories = [
        {
            image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=300&h=200&fit=crop",
            heading: "Fruits & Vegetables",
        },
        {
            image: "https://images.unsplash.com/photo-1629821137298-c6b71f4125e4?w=300&h=200&fit=crop",
            heading: "Dairy & Bakery",
        },
        {
            image: "https://cdn.pixabay.com/photo/2017/10/23/17/59/bread-2881871_1280.jpg",
            heading: "Groceries & Staples",
        },
        {
            image: "https://images.unsplash.com/photo-1614735241165-6756e1df61ab?w=300&h=200&fit=crop",
            heading: "Snacks & Beverages",
        },
        {
            image: "https://plus.unsplash.com/premium_photo-1730982218418-448f0d7bc8dd?w=300&h=200&fit=crop",
            heading: "Fast Food & Street Food",
        },
        {
            image: "https://plus.unsplash.com/premium_photo-1664372899448-05788a69406a?w=300&h=200&fit=crop",
            heading: "Household Essentials",
        },
        {
            image: "https://plus.unsplash.com/premium_photo-1661578344207-c25ecf918f1e?w=300&h=200&fit=crop",
            heading: "Personal Care",
        },
        {
            image: "https://images.unsplash.com/photo-1584839404042-8bc21d240e91?w=300&h=200&fit=crop",
            heading: "Baby & Kids",
        },
        {
            image: "https://images.unsplash.com/photo-1759674889558-00068ad8be5d?w=300&h=200&fit=crop",
            heading: "Pooja & Spiritual Items",
        },
        {
            image: "https://images.unsplash.com/photo-1654931800100-2ecf6eee7c64?w=300&h=200&fit=crop",
            heading: "Stationery & Office",
        },

    ];

    return (
        <ScrollView style={{ backgroundColor: isDark ? '#000' : '#FFFFFF' }}>
            <View style={styles.container}>
                {categories.map((category, index) => (
                    <CategoryCard
                        key={index}
                        image={category.image}
                        heading={category.heading}
                        onPress={() => handleCardPress(category.heading)}
                        backgroundColor={cardBg}
                        headingColor={textColor}
                    />
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 16,
    },
});

export default Categories;
