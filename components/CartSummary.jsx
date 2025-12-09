import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Cart Summary Component
const CartSummary = ({ cartItems, isDark, onCheckout }) => {
    console.log('Rendering CartSummary with items:', cartItems.length);

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = cartItems.reduce((sum, item) => {
        if (item.originalPrice) {
            return sum + ((item.originalPrice - item.price) * item.quantity);
        }
        return sum;
    }, 0);
    const deliveryFee = subtotal > 500 ? 0 : 40;
    const total = subtotal + deliveryFee;

    return (
        <View
            style={[
                styles.summaryContainer,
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
            <Text style={[
                styles.summaryTitle,
                { color: isDark ? '#fff' : '#000' }
            ]}>
                Order Summary
            </Text>

            {/* Price Breakdown */}
            <View style={styles.priceBreakdown}>
                <View style={styles.summaryPriceRow}>
                    <Text style={[
                        styles.priceLabel,
                        { color: isDark ? '#ccc' : '#666' }
                    ]}>
                        Subtotal ({cartItems.length} items)
                    </Text>
                    <Text style={[
                        styles.priceValue,
                        { color: isDark ? '#fff' : '#000' }
                    ]}>
                        ₹{subtotal.toFixed(2)}
                    </Text>
                </View>

                {discount > 0 && (
                    <View style={styles.summaryPriceRow}>
                        <Text style={[
                            styles.priceLabel,
                            { color: '#4caf50' }
                        ]}>
                            Discount
                        </Text>
                        <Text style={[
                            styles.priceValue,
                            { color: '#4caf50' }
                        ]}>
                            - ₹{discount.toFixed(2)}
                        </Text>
                    </View>
                )}

                <View style={styles.summaryPriceRow}>
                    <Text style={[
                        styles.priceLabel,
                        { color: isDark ? '#ccc' : '#666' }
                    ]}>
                        Delivery Fee
                    </Text>
                    <Text style={[
                        styles.priceValue,
                        { color: deliveryFee === 0 ? '#4caf50' : (isDark ? '#fff' : '#000') }
                    ]}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
                    </Text>
                </View>

                {subtotal < 500 && subtotal > 0 && (
                    <View style={[
                        styles.freeDeliveryBanner,
                        { backgroundColor: isDark ? 'rgba(76, 175, 80, 0.1)' : '#e8f5e9' }
                    ]}>
                        <Text style={[
                            styles.freeDeliveryText,
                            { color: isDark ? '#4caf50' : '#2e7d32' }
                        ]}>
                            Add ₹{(500 - subtotal).toFixed(2)} more for FREE delivery! 🚚
                        </Text>
                    </View>
                )}
            </View>

            {/* Total */}
            <View style={[
                styles.totalRow,
                {
                    borderTopColor: isDark
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.1)'
                }
            ]}>
                <Text style={[
                    styles.totalLabel,
                    { color: isDark ? '#fff' : '#000' }
                ]}>
                    Total Amount
                </Text>
                <Text style={styles.totalValue}>
                    ₹{total.toFixed(2)}
                </Text>
            </View>

            {/* Savings Badge */}
            {discount > 0 && (
                <View style={[
                    styles.savingsBadge,
                    { backgroundColor: isDark ? 'rgba(76, 175, 80, 0.2)' : '#e8f5e9' }
                ]}>
                    <Text style={[
                        styles.savingsText,
                        { color: isDark ? '#4caf50' : '#2e7d32' }
                    ]}>
                        🎉 You're saving ₹{discount.toFixed(2)} on this order!
                    </Text>
                </View>
            )}

            {/* Checkout Button */}
            <TouchableOpacity
                style={[
                    styles.checkoutButton,
                    { backgroundColor: cartItems.length === 0 ? '#ccc' : '#295e42' }
                ]}
                onPress={onCheckout}
                disabled={cartItems.length === 0}
                activeOpacity={0.8}
            >
                <Text style={styles.checkoutButtonText}>
                    {cartItems.length === 0 ? 'Cart is Empty' : 'Proceed to Checkout'}
                </Text>
            </TouchableOpacity>

            {/* Additional Info */}
            <View style={styles.infoContainer}>
                <Text style={[
                    styles.infoText,
                    { color: isDark ? '#888' : '#999' }
                ]}>
                    ✓ Safe and secure payments
                </Text>
                <Text style={[
                    styles.infoText,
                    { color: isDark ? '#888' : '#999' }
                ]}>
                    ✓ Easy returns and refunds
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    summaryContainer: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 16,
        marginTop: 8,
        marginBottom: 20,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    priceBreakdown: {
        marginBottom: 16,
    },
    summaryPriceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    priceLabel: {
        fontSize: 14,
        fontWeight: '500',
    },
    priceValue: {
        fontSize: 14,
        fontWeight: '600',
    },
    freeDeliveryBanner: {
        padding: 10,
        borderRadius: 8,
        marginTop: 8,
    },
    freeDeliveryText: {
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        marginTop: 8,
        borderTopWidth: 2,
        marginBottom: 12,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: '700',
    },
    totalValue: {
        fontSize: 22,
        fontWeight: '700',
        color: '#295e42',
    },
    savingsBadge: {
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
    },
    savingsText: {
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
    },
    checkoutButton: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    checkoutButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    infoContainer: {
        gap: 6,
    },
    infoText: {
        fontSize: 12,
        fontWeight: '500',
        textAlign: 'center',
    },
});

export default CartSummary;
