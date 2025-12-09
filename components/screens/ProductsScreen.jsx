import { Dimensions, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { ProductCard } from '../ProductCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;
const CATEGORY_CARD_WIDTH = GRID_CARD_WIDTH - 10;
const CARD_GAP = 16;
const HORIZONTAL_PADDING = 16;

const ProductsScreen = ({ products }) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const handleAddToCart = (product) => {
        console.log('🛒 Added to cart:', product.name);
    };

    const renderSection = (title, emoji, filterFn) => {
        const filtered = products.filter(filterFn);
        if (!filtered.length) return null;

        return (
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                    {emoji} {title}
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
                    {filtered.map(product => (
                        <View key={product.id} style={styles.horizontalCardWrapper}>
                            <ProductCard product={product} onAddToCart={handleAddToCart} cardWidth={CATEGORY_CARD_WIDTH} />
                        </View>
                    ))}
                </ScrollView>
            </View>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
                        Quick Delivery 🚀
                    </Text>
                    <Text style={[styles.subtitle, { color: isDark ? '#888' : '#666' }]}>
                        Fresh groceries & food in 10 minutes
                    </Text>
                </View>

                {renderSection('Fresh Vegetables & Fruits', '🥬', p => p.category.includes('Fruit') || p.category.includes('Vegetable'))}
                {renderSection('Fast Food Favorites', '🍔', p => p.category.includes('Fast Food'))}
                {renderSection('Dairy & Essentials', '🥛', p => p.category.includes('Dairy') || p.category.includes('Bakery'))}

                {/* All Products Grid */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>✨ All Products</Text>
                    <View style={styles.gridContainer}>
                        {products.map(product => (
                            <View key={product.id} style={styles.gridItem}>
                                <ProductCard product={product} onAddToCart={handleAddToCart} cardWidth={GRID_CARD_WIDTH} />
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default ProductsScreen;

const styles = StyleSheet.create({
    container: {},
    scrollContent: { paddingBottom: 20 },
    header: { paddingHorizontal: HORIZONTAL_PADDING, paddingTop: 20, paddingBottom: 16 },
    title: { fontSize: 28, fontWeight: '800', marginBottom: 4, marginTop: 90 },
    subtitle: { fontSize: 15, fontWeight: '500' },
    section: { marginBottom: 24 },
    sectionTitle: { fontSize: 20, fontWeight: '700', paddingHorizontal: HORIZONTAL_PADDING, marginBottom: 12 },
    horizontalScroll: { paddingLeft: HORIZONTAL_PADDING, paddingRight: HORIZONTAL_PADDING },
    horizontalCardWrapper: { marginRight: 12 },
    gridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: HORIZONTAL_PADDING, gap: CARD_GAP },
    gridItem: { marginBottom: 0 },
});
