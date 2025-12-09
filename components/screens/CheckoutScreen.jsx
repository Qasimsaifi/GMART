import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

const CheckoutScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const [deliveryAddress, setDeliveryAddress] = useState({
        name: "John Doe",
        phone: "+91 98765 43210",
        address: "123 Main Street, Apartment 4B",
        city: "Mumbai",
        pincode: "400001",
        type: "Home"
    });

    const [paymentMethod, setPaymentMethod] = useState("upi");
    const [deliveryTime, setDeliveryTime] = useState("10 mins");
    const [specialInstructions, setSpecialInstructions] = useState("");

    const cartItems = [
        {
            id: 1,
            name: "Fresh Organic Tomatoes",
            price: 49,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop",
            variant: "500g"
        },
        {
            id: 2,
            name: "Red Onions",
            price: 35,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop",
            variant: "250g"
        },
        {
            id: 3,
            name: "Green Capsicum",
            price: 45,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop",
            variant: "3 pieces"
        }
    ];

    const orderSummary = {
        itemsTotal: 49 * 2 + 35 + 45,
        deliveryFee: 0,
        packingFee: 5,
        discount: 25,
        grandTotal: 49 * 2 + 35 + 45 + 5 - 25
    };

    const deliveryTimes = [
        { label: "⚡ Express (10 mins)", value: "10 mins" },
        { label: "🚀 Fast (15 mins)", value: "15 mins" },
        { label: "⏰ Standard (20 mins)", value: "20 mins" }
    ];

    const paymentMethods = [
        { id: "upi", name: "💳 UPI Payment", icon: "📱" },
        { id: "card", name: "💳 Credit/Debit Card", icon: "💳" },
        { id: "wallet", name: "💰 Wallet", icon: "💰" },
        { id: "cod", name: "💵 Cash on Delivery", icon: "💵" }
    ];

    const handlePlaceOrder = () => {
        Alert.alert(
            "🎉 Order Placed!",
            `Your order will be delivered in ${deliveryTime}\nTotal: ₹${orderSummary.grandTotal}`,
            [{ text: "Track Order", onPress: () => console.log("Track order") }]
        );
    };

    const SectionCard = ({ children, title, style }) => (
        <View style={[
            styles.sectionCard,
            {
                backgroundColor: isDark
                    ? "rgba(18, 18, 18, 0.95)"
                    : "rgba(255, 248, 240, 0.95)",
                borderColor: isDark
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
            },
            style
        ]}>
            {title && (
                <Text style={[
                    styles.sectionTitle,
                    { color: isDark ? '#fff' : '#000' }
                ]}>
                    {title}
                </Text>
            )}
            {children}
        </View>
    );

    return (
        <View style={[
            styles.container,
            {
                backgroundColor: isDark ? "#000" : "#f8f9fa",
            }
        ]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Delivery Address */}
                <SectionCard title="📍 Delivery Address">
                    <View style={styles.addressContainer}>
                        <View style={styles.addressHeader}>
                            <Text style={[
                                styles.addressName,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                {deliveryAddress.name}
                            </Text>
                            <View style={[
                                styles.addressType,
                                { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)' }
                            ]}>
                                <Text style={[
                                    styles.addressTypeText,
                                    { color: isDark ? '#4caf50' : '#295e42' }
                                ]}>
                                    {deliveryAddress.type}
                                </Text>
                            </View>
                        </View>
                        <Text style={[
                            styles.addressText,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            {deliveryAddress.address}
                        </Text>
                        <Text style={[
                            styles.addressText,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            {deliveryAddress.city} - {deliveryAddress.pincode}
                        </Text>
                        <Text style={[
                            styles.addressPhone,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            📞 {deliveryAddress.phone}
                        </Text>
                        <TouchableOpacity style={styles.changeAddressButton}>
                            <Text style={styles.changeAddressText}>Change Address</Text>
                        </TouchableOpacity>
                    </View>
                </SectionCard>

                {/* Delivery Time */}
                <SectionCard title="⏰ Delivery Time" style={{ marginTop: 16 }}>
                    <View style={styles.deliveryTimeContainer}>
                        {deliveryTimes.map((time) => (
                            <TouchableOpacity
                                key={time.value}
                                style={[
                                    styles.deliveryTimeOption,
                                    {
                                        backgroundColor: deliveryTime === time.value
                                            ? (isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)')
                                            : 'transparent',
                                        borderColor: isDark
                                            ? "rgba(255, 255, 255, 0.1)"
                                            : "rgba(0, 0, 0, 0.1)",
                                    }
                                ]}
                                onPress={() => setDeliveryTime(time.value)}
                            >
                                <Text style={[
                                    styles.deliveryTimeText,
                                    {
                                        color: isDark ? '#fff' : '#000',
                                        fontWeight: deliveryTime === time.value ? '700' : '500'
                                    }
                                ]}>
                                    {time.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </SectionCard>

                {/* Order Items */}
                <SectionCard title="🛒 Order Items" style={{ marginTop: 16 }}>
                    {cartItems.map((item, index) => (
                        <View key={item.id} style={[
                            styles.orderItem,
                            index !== cartItems.length - 1 && styles.orderItemBorder,
                            { borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }
                        ]}>
                            <View style={styles.itemImageContainer}>
                                <Text style={styles.itemQuantityBadge}>{item.quantity}</Text>
                            </View>
                            <View style={styles.itemDetails}>
                                <Text style={[
                                    styles.itemName,
                                    { color: isDark ? '#fff' : '#000' }
                                ]}>
                                    {item.name}
                                </Text>
                                <Text style={[
                                    styles.itemVariant,
                                    { color: isDark ? '#888' : '#666' }
                                ]}>
                                    {item.variant}
                                </Text>
                            </View>
                            <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
                        </View>
                    ))}
                </SectionCard>

                {/* Special Instructions */}
                <SectionCard title="📝 Special Instructions" style={{ marginTop: 16 }}>
                    <TextInput
                        style={[
                            styles.instructionsInput,
                            {
                                backgroundColor: isDark
                                    ? "rgba(255, 255, 255, 0.05)"
                                    : "rgba(0, 0, 0, 0.03)",
                                color: isDark ? '#fff' : '#000',
                                borderColor: isDark
                                    ? "rgba(255, 255, 255, 0.1)"
                                    : "rgba(0, 0, 0, 0.1)",
                            }
                        ]}
                        placeholder="Any special instructions for delivery..."
                        placeholderTextColor={isDark ? '#888' : '#999'}
                        value={specialInstructions}
                        onChangeText={setSpecialInstructions}
                        multiline
                        numberOfLines={3}
                    />
                </SectionCard>

                {/* Payment Method */}
                <SectionCard title="💳 Payment Method" style={{ marginTop: 16 }}>
                    {paymentMethods.map((method, index) => (
                        <TouchableOpacity
                            key={method.id}
                            style={[
                                styles.paymentMethod,
                                index !== paymentMethods.length - 1 && styles.paymentMethodBorder,
                                { borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }
                            ]}
                            onPress={() => setPaymentMethod(method.id)}
                        >
                            <View style={styles.paymentMethodLeft}>
                                <Text style={styles.paymentIcon}>{method.icon}</Text>
                                <Text style={[
                                    styles.paymentName,
                                    { color: isDark ? '#fff' : '#000' }
                                ]}>
                                    {method.name}
                                </Text>
                            </View>
                            <View style={[
                                styles.radioButton,
                                {
                                    borderColor: isDark ? '#4caf50' : '#295e42',
                                    backgroundColor: paymentMethod === method.id
                                        ? (isDark ? '#4caf50' : '#295e42')
                                        : 'transparent'
                                }
                            ]}>
                                {paymentMethod === method.id && (
                                    <View style={styles.radioInner} />
                                )}
                            </View>
                        </TouchableOpacity>
                    ))}
                </SectionCard>

                {/* Order Summary */}
                <SectionCard title="📊 Order Summary" style={{ marginTop: 16 }}>
                    <View style={styles.summaryRow}>
                        <Text style={[
                            styles.summaryLabel,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Items Total
                        </Text>
                        <Text style={[
                            styles.summaryValue,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            ₹{orderSummary.itemsTotal}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={[
                            styles.summaryLabel,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Delivery Fee
                        </Text>
                        <Text style={[
                            styles.summaryValue,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            Free
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={[
                            styles.summaryLabel,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Packing Fee
                        </Text>
                        <Text style={[
                            styles.summaryValue,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            ₹{orderSummary.packingFee}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={[
                            styles.summaryLabel,
                            { color: isDark ? '#4caf50' : '#2e7d32' }
                        ]}>
                            Discount
                        </Text>
                        <Text style={[
                            styles.summaryValue,
                            { color: isDark ? '#4caf50' : '#2e7d32' }
                        ]}>
                            -₹{orderSummary.discount}
                        </Text>
                    </View>
                    <View style={[
                        styles.summaryDivider,
                        { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }
                    ]} />
                    <View style={styles.summaryRow}>
                        <Text style={[
                            styles.grandTotalLabel,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            Grand Total
                        </Text>
                        <Text style={styles.grandTotalValue}>
                            ₹{orderSummary.grandTotal}
                        </Text>
                    </View>
                </SectionCard>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Bar */}
            <View style={[
                styles.bottomBar,
                {
                    backgroundColor: isDark
                        ? "rgba(18, 18, 18, 0.95)"
                        : "rgba(255, 248, 240, 0.95)",
                    borderTopColor: isDark
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 0, 0, 0.05)",
                }
            ]}>
                <View style={styles.bottomBarContent}>
                    <View style={styles.totalContainer}>
                        <Text style={[
                            styles.totalLabel,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Total Amount
                        </Text>
                        <Text style={styles.totalAmount}>
                            ₹{orderSummary.grandTotal}
                        </Text>
                    </View>
                    <TouchableOpacity
                        style={styles.placeOrderButton}
                        onPress={handlePlaceOrder}
                    >
                        <Text style={styles.placeOrderText}>
                            Place Order • {deliveryTime}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
    },
    scrollView: {
        // flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 10,
    },
    sectionCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
        letterSpacing: 0.3,
    },
    addressContainer: {
        gap: 8,
    },
    addressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addressName: {
        fontSize: 16,
        fontWeight: '600',
    },
    addressType: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    addressTypeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    addressText: {
        fontSize: 14,
        lineHeight: 20,
    },
    addressPhone: {
        fontSize: 14,
        marginTop: 4,
    },
    changeAddressButton: {
        marginTop: 12,
        alignSelf: 'flex-start',
    },
    changeAddressText: {
        color: '#295e42',
        fontSize: 14,
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
    deliveryTimeContainer: {
        gap: 12,
    },
    deliveryTimeOption: {
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
    deliveryTimeText: {
        fontSize: 15,
    },
    orderItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    orderItemBorder: {
        borderBottomWidth: 1,
    },
    itemImageContainer: {
        width: 50,
        height: 50,
        borderRadius: 8,
        backgroundColor: '#f0f0f0',
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemQuantityBadge: {
        fontSize: 14,
        fontWeight: '700',
        color: '#295e42',
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },
    itemVariant: {
        fontSize: 13,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '700',
        color: '#295e42',
    },
    instructionsInput: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        fontSize: 15,
        textAlignVertical: 'top',
        minHeight: 80,
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    paymentMethodBorder: {
        borderBottomWidth: 1,
    },
    paymentMethodLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    paymentIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    paymentName: {
        fontSize: 15,
        fontWeight: '500',
    },
    radioButton: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 15,
    },
    summaryValue: {
        fontSize: 15,
        fontWeight: '500',
    },
    summaryDivider: {
        height: 1,
        marginVertical: 8,
    },
    grandTotalLabel: {
        fontSize: 18,
        fontWeight: '700',
    },
    grandTotalValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#295e42',
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopWidth: 1,
        paddingHorizontal: 20,
        paddingVertical: 16,
        paddingBottom: 30,
    },
    bottomBarContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    totalContainer: {
        flex: 1,
    },
    totalLabel: {
        fontSize: 14,
        marginBottom: 2,
    },
    totalAmount: {
        fontSize: 20,
        fontWeight: '700',
        color: '#295e42',
    },
    placeOrderButton: {
        backgroundColor: '#295e42',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        marginLeft: 16,
    },
    placeOrderText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default CheckoutScreen;
