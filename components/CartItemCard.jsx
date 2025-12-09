import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Cart Item Card Component
const CartItemCard = ({ item, onUpdateQuantity, onRemove, isDark }) => {
    console.log('Rendering CartItemCard:', item.name);

    return (
        <View
            style={[
                styles.cartItem,
                {
                    backgroundColor: isDark
                        ? "rgba(18, 18, 18, 0.95)"
                        : "rgba(255, 248, 240, 0.95)",
                    borderColor: isDark
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 0, 0, 0.05)",
                }
            ]}
        >
            <View style={styles.itemContent}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: item.image }}
                        style={styles.productImage}
                        resizeMode="cover"
                    />
                    {item.discount && (
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>{item.discount}</Text>
                        </View>
                    )}
                </View>

                {/* Product Details */}
                <View style={styles.detailsContainer}>
                    {item.category && (
                        <Text style={[
                            styles.categoryText,
                            { color: isDark ? '#888' : '#666' }
                        ]}>
                            {item.category}
                        </Text>
                    )}

                    <Text
                        style={[
                            styles.productName,
                            { color: isDark ? '#fff' : '#000' }
                        ]}
                        numberOfLines={2}
                    >
                        {item.name}
                    </Text>

                    {/* Rating */}
                    {item.rating && (
                        <View style={styles.ratingRow}>
                            <Text style={styles.starIcon}>⭐</Text>
                            <Text style={[
                                styles.ratingText,
                                { color: isDark ? '#ffd700' : '#f9a825' }
                            ]}>
                                {item.rating}
                            </Text>
                        </View>
                    )}

                    {/* Price Row */}
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>₹{item.price}</Text>
                        {item.originalPrice && (
                            <Text style={[
                                styles.originalPrice,
                                { color: isDark ? '#888' : '#999' }
                            ]}>
                                ₹{item.originalPrice}
                            </Text>
                        )}
                    </View>

                    {/* Delivery Info */}
                    {item.deliveryTime && (
                        <View style={[
                            styles.deliveryBadge,
                            { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : '#e8f5e9' }
                        ]}>
                            <Text style={[
                                styles.deliveryText,
                                { color: isDark ? '#4caf50' : '#2e7d32' }
                            ]}>
                                ⚡ {item.deliveryTime}
                            </Text>
                        </View>
                    )}
                </View>
            </View>

            {/* Quantity Controls & Remove Button */}
            <View style={styles.actionsContainer}>
                <View style={styles.quantityContainer}>
                    <TouchableOpacity
                        style={[
                            styles.quantityButton,
                            {
                                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                                borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                            }
                        ]}
                        onPress={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                    >
                        <Text style={[
                            styles.quantityButtonText,
                            {
                                color: item.quantity <= 1
                                    ? (isDark ? '#555' : '#ccc')
                                    : (isDark ? '#fff' : '#000')
                            }
                        ]}>
                            −
                        </Text>
                    </TouchableOpacity>

                    <Text style={[
                        styles.quantityText,
                        { color: isDark ? '#fff' : '#000' }
                    ]}>
                        {item.quantity}
                    </Text>

                    <TouchableOpacity
                        style={[
                            styles.quantityButton,
                            {
                                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                                borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                            }
                        ]}
                        onPress={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                        <Text style={[
                            styles.quantityButtonText,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            +
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => onRemove(item.id)}
                >
                    <Text style={styles.removeButtonText}>🗑️ Remove</Text>
                </TouchableOpacity>
            </View>

            {/* Total Price for this item */}
            <View style={styles.itemTotalContainer}>
                <Text style={[
                    styles.itemTotalLabel,
                    { color: isDark ? '#888' : '#666' }
                ]}>
                    Item Total:
                </Text>
                <Text style={styles.itemTotalPrice}>
                    ₹{(item.price * item.quantity).toFixed(2)}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cartItem: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 12,
        marginBottom: 12,
        minHeight: 200,
    },
    itemContent: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    imageContainer: {
        position: 'relative',
        width: 100,
        height: 100,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#f5f5f5',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    discountBadge: {
        position: 'absolute',
        top: 6,
        left: 6,
        backgroundColor: '#ff4444',
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 4,
    },
    discountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    detailsContainer: {
        width: '60%',
        marginLeft: 12,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
        lineHeight: 19,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    starIcon: {
        fontSize: 11,
        marginRight: 3,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: '#295e42',
    },
    originalPrice: {
        fontSize: 12,
        textDecorationLine: 'line-through',
    },
    deliveryBadge: {
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 4,
        alignSelf: 'flex-start',
    },
    deliveryText: {
        fontSize: 10,
        fontWeight: '600',
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.05)',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonText: {
        fontSize: 18,
        fontWeight: '600',
    },
    quantityText: {
        fontSize: 16,
        fontWeight: '700',
        minWidth: 30,
        textAlign: 'center',
    },
    removeButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    removeButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#ff4444',
    },
    itemTotalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.05)',
    },
    itemTotalLabel: {
        fontSize: 13,
        fontWeight: '600',
    },
    itemTotalPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: '#295e42',
    },
});

export default CartItemCard;
