import { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';
import { ProductCard } from '../../components/ProductCard';

const FavoritesScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const SCREEN_WIDTH = Dimensions.get('window').width;
    const GAP = 12;
    const CARD_WIDTH = (SCREEN_WIDTH - GAP * 3) / 2; // exact 2-column fit

    const [favoriteProducts, setFavoriteProducts] = useState([
        {
            id: 1,
            name: "Fresh Organic Tomatoes",
            price: 49,
            originalPrice: 69,
            rating: 4.5,
            reviews: 234,
            deliveryTime: "10 mins",
            discount: "29% OFF",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400"
        },
        {
            id: 2,
            name: "Green Capsicum",
            price: 45,
            originalPrice: 55,
            rating: 4.6,
            reviews: 89,
            deliveryTime: "10 mins",
            isNew: true,
            image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400"
        },
        {
            id: 3,
            name: "Organic Carrots",
            price: 40,
            originalPrice: 50,
            rating: 4.7,
            reviews: 178,
            deliveryTime: "8 mins",
            discount: "20% OFF",
            image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400"
        },
        {
            id: 4,
            name: "Fresh Strawberries",
            price: 89,
            originalPrice: 120,
            rating: 4.8,
            reviews: 312,
            deliveryTime: "15 mins",
            discount: "26% OFF",
            isNew: true,
            image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=400"
        },
    ]);

    const handleAddToCart = (product) => {
        Alert.alert("🛒 Add to Cart", `${product.name} added to cart!`);
    };

    const handleRemoveFromFavorites = (id) => {
        setFavoriteProducts(favoriteProducts.filter(p => p.id !== id));
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? "#000" : "#f8f9fa" },
            ]}
        >
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>

                        <Text style={[styles.subtitle, { color: isDark ? '#888' : '#666' }]}>
                            {favoriteProducts.length} {favoriteProducts.length === 1 ? 'item' : 'items'} saved
                        </Text>
                    </View>
                </View>

                {/* Grid */}
                <View style={[styles.grid, { gap: GAP }]}>
                    {favoriteProducts.map((product) => (
                        <View key={product.id} style={{ width: CARD_WIDTH }}>
                            <ProductCard
                                product={product}
                                cardWidth={CARD_WIDTH}
                                onAddToCart={handleAddToCart}
                            />
                            <TouchableOpacity
                                style={[
                                    styles.removeButton,
                                    {
                                        backgroundColor: isDark
                                            ? "rgba(255,68,68,0.9)"
                                            : "#ff4444",
                                    },
                                ]}
                                onPress={() => handleRemoveFromFavorites(product.id)}
                            >
                                <Text style={styles.removeButtonText}>Remove</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginVertical: 16,
        paddingHorizontal: 12,
    },
    title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
    subtitle: { fontSize: 16, fontWeight: '500' },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    removeButton: {
        marginTop: 8,
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
    },
    removeButtonText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});

export default FavoritesScreen;
