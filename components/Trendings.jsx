import { ScrollView, StyleSheet, Text, View } from 'react-native';
// import { ProductCard } from '';
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from 'expo-router';
import { TrendingCard } from './TrendingCard';
export default function TrendingSection() {
    const colorScheme = useColorScheme();
    const router = useRouter();
    const isDark = colorScheme === 'dark';
    const products = [
        {
            id: '1',
            name: 'Maggi 2-Minute Noodles',
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400',
            price: 12,
            originalPrice: 15,
            discount: '20% OFF',
            deliveryTime: '10 mins',
        },
        {
            id: '2',
            name: 'Coca Cola 750ml',
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
            price: 40,
            originalPrice: 50,
            discount: '20% OFF',
            deliveryTime: '8 mins',
        },
        {
            id: '3',
            name: 'Fresh Bananas (6 pcs)',
            image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
            price: 30,
            deliveryTime: '10 mins',
        },
        {
            id: '4',
            name: 'Amul Milk 500ml',
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
            price: 25,
            deliveryTime: '7 mins',
        },
        {
            id: '5',
            name: 'Fresh Tomatoes 1kg',
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
            price: 35,
            originalPrice: 45,
            discount: '22% OFF',
            deliveryTime: '10 mins',
        },
        {
            id: '6',
            name: 'Lays Chips Party Pack',
            image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
            price: 50,
            originalPrice: 60,
            discount: '17% OFF',
            deliveryTime: '9 mins',
        },
        {
            id: '7',
            name: 'Brown Bread',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
            price: 35,
            originalPrice: 40,
            discount: '12% OFF',
            deliveryTime: '10 mins',
        },
        {
            id: '8',
            name: 'Farm Fresh Eggs (10 pcs)',
            image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
            price: 60,
            deliveryTime: '8 mins',
        },
        {
            id: '9',
            name: 'Red Bull Energy Drink',
            image: 'https://images.unsplash.com/photo-1570526427001-9d80d114054d?w=400',
            price: 125,
            originalPrice: 150,
            discount: '17% OFF',
            deliveryTime: '10 mins',
        },
        {
            id: '10',
            name: 'Fresh Green Apples 1kg',
            image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
            price: 120,
            originalPrice: 140,
            discount: '14% OFF',
            deliveryTime: '9 mins',
        },
    ];
    function handleOnClick(productsGrid) {
        router.push('(screens)/ProductDetails')
    }
    return (
        <View style={styles.container}>
            {/* You create your own section */}
            <View style={styles.section}>
                <Text style={[styles.title, { color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'grey' }]}>10-MINUTE BESTSELLERS</Text>

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {products.map((product) => (
                        <TrendingCard
                            key={product.id}
                            product={product}
                            onPress={(p) => handleOnClick(p)}
                        />
                    ))}
                </ScrollView>
            </View>


        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, marginBottom: 10 },
    section: { marginVertical: 1, paddingLeft: 16, },
    title: {
        fontSize: 18,
        fontWeight: "500",
        opacity: 0.5,
        // paddingLeft: 15,
        paddingTop: 30,
        paddingBottom: 15
    },

});
