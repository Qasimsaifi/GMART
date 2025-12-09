import { Image, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

// Product Card Component
export const TrendingCard = ({ product, onPress }) => {

    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <TouchableOpacity
            style={[
                styles.card,
                {
                    backgroundColor: isDark
                        ? "rgba(18, 18, 18, 0.95)"
                        : "rgba(255, 248, 240, 0.95)",
                    borderColor: isDark
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 0, 0, 0.05)",
                }
            ]}
            onPress={() => onPress && onPress(product)}
            activeOpacity={0.7}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                />
                {product.discount && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{product.discount}</Text>
                    </View>
                )}
            </View>

            <View style={styles.cardContent}>
                <Text
                    style={[
                        styles.productName,
                        { color: isDark ? '#fff' : '#000' }
                    ]}
                    numberOfLines={2}
                >
                    {product.name}
                </Text>

                <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{product.price}</Text>
                    {product.originalPrice && (
                        <Text style={[
                            styles.originalPrice,
                            { color: isDark ? '#888' : '#999' }
                        ]}>
                            ₹{product.originalPrice}
                        </Text>
                    )}
                </View>

                {product.deliveryTime && (
                    <View style={[
                        styles.deliveryBadge,
                        { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : '#e8f5e9' }
                    ]}>
                        <Text style={[
                            styles.deliveryText,
                            { color: isDark ? '#4caf50' : '#2e7d32' }
                        ]}>
                            ⚡ {product.deliveryTime}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: 190,
        borderRadius: 16,
        overflow: 'hidden',
        marginRight: 12,
        borderWidth: 1,
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: 140,
        backgroundColor: '#f5f5f5',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    discountBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: '#ff4444',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
    },
    discountText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    cardContent: {
        padding: 12,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        height: 38,
        lineHeight: 19,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    price: {
        fontSize: 18,
        fontWeight: '700',
        color: '#295e42',
    },
    originalPrice: {
        fontSize: 13,
        textDecorationLine: 'line-through',
    },
    deliveryBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    deliveryText: {
        fontSize: 11,
        fontWeight: '600',
    },
});
