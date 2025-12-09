import { Image, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';

export const FilterProductCard = ({ product, onPress }) => {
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
                        ? "rgba(255, 255, 255, 0.08)"
                        : "rgba(0, 0, 0, 0.05)",
                },
            ]}
            activeOpacity={0.8}
            onPress={() => onPress && onPress(product)}
        >
            {/* Product Image */}
            <View style={styles.imageWrapper}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
                {product.discount && (
                    <View style={styles.discountTag}>
                        <Text style={styles.discountText}>{product.discount}</Text>
                    </View>
                )}
            </View>

            {/* Product Info */}
            <View style={styles.content}>
                <Text
                    style={[
                        styles.name,
                        { color: isDark ? "#f5f5f5" : "#222" },
                    ]}
                    numberOfLines={2}
                >
                    {product.name}
                </Text>

                <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{product.price}</Text>
                    {product.originalPrice && (
                        <Text
                            style={[
                                styles.originalPrice,
                                { color: isDark ? "#888" : "#999" },
                            ]}
                        >
                            ₹{product.originalPrice}
                        </Text>
                    )}
                </View>

                {/* Extra Tag (for Fast Pick, Bestseller, etc.) */}
                {product.tag && (
                    <View
                        style={[
                            styles.tagContainer,
                            {
                                backgroundColor: isDark
                                    ? "rgba(41, 94, 66, 0.25)"
                                    : "#e8f5e9",
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.tagText,
                                { color: isDark ? "#4caf50" : "#2e7d32" },
                            ]}
                        >
                            ⚡ {product.tag}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flex: 1,
        borderRadius: 14,
        overflow: 'hidden',
        borderWidth: 1,
        // elevation: 0.5,
    },
    imageWrapper: {
        position: 'relative',
        width: '100%',
        aspectRatio: 1.3,
        backgroundColor: '#f5f5f5',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    discountTag: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: '#ff4444',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 5,
    },
    discountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    content: {
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    name: {
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 4,
        lineHeight: 18,
        minHeight: 36,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    price: {
        fontSize: 15,
        fontWeight: '700',
        color: '#295e42',
    },
    originalPrice: {
        fontSize: 12,
        textDecorationLine: 'line-through',
    },
    tagContainer: {
        alignSelf: 'flex-start',
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 5,
    },
    tagText: {
        fontSize: 10,
        fontWeight: '600',
    },
});
