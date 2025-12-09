import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

export const ProductCard = ({ product, onAddToCart, cardWidth = 180 }) => {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    console.log(product);

    return (
        <TouchableOpacity
            style={[
                styles.card,
                {
                    width: cardWidth,
                    backgroundColor: isDark ? 'rgba(18,18,18,0.95)' : 'rgba(255,248,240,0.95)',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                },
            ]}
            onPress={() => router.push('(screens)/ProductDetails')}
            activeOpacity={0.8}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{
                        uri: Array.isArray(product.image)
                            ? product.image[0]        // use first image from array
                            : product.image || 'https://via.placeholder.com/400?text=No+Image',
                    }}
                    style={styles.productImage}
                    resizeMode="cover"
                />


                {product.discount && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{product.discount}</Text>
                    </View>
                )}
                {product.isNew && (
                    <View style={styles.newBadge}>
                        <Text style={styles.newText}>NEW</Text>
                    </View>
                )}
            </View>

            <View style={styles.cardContent}>
                <Text style={[styles.categoryText, { color: isDark ? '#888' : '#666' }]}>
                    {product.category?.toUpperCase() || 'GENERAL'}
                </Text>

                <Text style={[styles.productName, { color: isDark ? '#fff' : '#000' }]} numberOfLines={2}>
                    {product.name}
                </Text>

                <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{product.price}</Text>
                    {product.originalPrice && (
                        <Text style={[styles.originalPrice, { color: isDark ? '#888' : '#999' }]}>
                            ₹{product.originalPrice}
                        </Text>
                    )}
                </View>

                {product.deliveryTime && (
                    <Text style={[styles.deliveryText, { color: isDark ? '#4caf50' : '#2e7d32' }]}>
                        ⚡ {product.deliveryTime}
                    </Text>
                )}

                <TouchableOpacity
                    style={[styles.addToCartButton, { backgroundColor: '#295e42' }]}
                    onPress={() => onAddToCart(product)}
                >
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: { flex: 1, height: "auto", borderRadius: 16, overflow: 'hidden', borderWidth: 1, marginBottom: 8 },
    imageContainer: { width: '100%', height: 140, position: 'relative', backgroundColor: '#f5f5f5' },
    productImage: { width: '100%', height: '100%' },
    discountBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: '#ff4444', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
    discountText: { color: '#fff', fontSize: 11, fontWeight: '700' },
    newBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: '#295e42', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
    newText: { color: '#fff', fontSize: 10, fontWeight: '700' },
    cardContent: { flex: 1, padding: 12 },
    categoryText: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
    productName: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
    priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    price: { fontSize: 18, fontWeight: '700', color: '#295e42' },
    originalPrice: { fontSize: 13, textDecorationLine: 'line-through' },
    deliveryText: { fontSize: 12, fontWeight: '600', marginTop: 4 },
    addToCartButton: { marginTop: 10, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
    addToCartText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
