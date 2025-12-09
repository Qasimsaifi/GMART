import { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { supabase } from '../../lib/supabase';
import { ProductCard } from '../ProductCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;
const CARD_GAP = 16;
const HORIZONTAL_PADDING = 16;

const CategorisedProductsScreen = ({ category }) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const categoryEmojis = {
        'Fruits & Vegetables': '🥬',
        'Dairy & Bakery': '🥛',
        'Groceries & Staples': '🌾',
        'Snacks & Beverages': '🍿',
        'Fast Food & Street Food': '🍔',
        'Household Essentials': '🧹',
        'Personal Care': '🧴',
        'Baby & Kids': '👶',
        'Pooja & Spiritual Items': '🪔',
        'Stationery & Office': '📝',
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                // ✅ Fetch products with categories join (if setup as foreign key)
                const { data, error } = await supabase
                    .from('products')
                    .select(`
                        *,
                        categories (
                            id,
                            name
                        )
                    `);

                if (error) throw error;

                // ✅ Normalize product data
                const normalized = data.map(p => ({
                    id: p.id,
                    name: p.name,
                    image: p.images,
                    price: p.price,
                    originalPrice: p.original_price,
                    discount: p.discount_label,
                    category: p.categories?.name || 'Miscellaneous',
                    rating: p.rating,
                    reviews: p.reviews_count,
                    deliveryTime: p.delivery_time,
                    stock: p.stock,
                    isNew: p.is_new,
                }));

                // ✅ Filter by category name from param
                const filtered = category
                    ? normalized.filter(p => p.category?.toLowerCase() === category.toLowerCase())
                    : normalized;

                setProducts(filtered);
            } catch (err) {
                console.error('❌ Error fetching category products:', err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [category]);

    const handleAddToCart = (product) => {
        console.log('🛒 Add to cart:', product.name);
    };

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#295e42" />
                <Text style={{ marginTop: 10, color: '#666' }}>Loading products...</Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
                        {categoryEmojis[category] || '📦'} {category || 'All Products'}
                    </Text>
                    <Text style={[styles.subtitle, { color: isDark ? '#888' : '#666' }]}>
                        {products.length} products available
                    </Text>
                </View>

                {/* Products Grid */}
                {products.length > 0 ? (
                    <View style={styles.gridContainer}>
                        {products.map((product) => (
                            <View key={product.id} style={styles.gridItem}>
                                <ProductCard
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                    cardWidth={GRID_CARD_WIDTH}
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    <View style={styles.emptyState}>
                        <Text style={[styles.emptyText, { color: isDark ? '#888' : '#666' }]}>
                            No products found in this category
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

export default CategorisedProductsScreen;

const styles = StyleSheet.create({
    container: { marginTop: 20, flex: 1 },
    scrollContent: { paddingBottom: 20 },
    loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { paddingHorizontal: HORIZONTAL_PADDING, paddingTop: 20, paddingBottom: 16 },
    title: { fontSize: 28, fontWeight: '800', marginBottom: 4, marginTop: 60 },
    subtitle: { fontSize: 15, fontWeight: '500' },
    gridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: HORIZONTAL_PADDING, gap: CARD_GAP },
    gridItem: { marginBottom: 0 },
    emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
    emptyText: { fontSize: 16, fontWeight: '500' },
});
