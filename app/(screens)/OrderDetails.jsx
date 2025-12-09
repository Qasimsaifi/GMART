import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

const OrderDetailsScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();

    const [order] = useState({
        id: "ORD-789456",
        status: "delivered",
        statusText: "Delivered",
        orderDate: "2024-01-15 14:30",
        deliveryDate: "2024-01-15 14:45",
        deliveryTime: "15 mins",
        address: {
            name: "John Doe",
            phone: "+91 98765 43210",
            address: "123 Main Street, Apartment 4B",
            city: "Mumbai",
            pincode: "400001",
            type: "Home"
        },
        payment: {
            method: "UPI",
            status: "Paid",
            transactionId: "TXN-123456789"
        },
        items: [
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
        ],
        summary: {
            itemsTotal: 49 * 2 + 35 + 45,
            deliveryFee: 0,
            packingFee: 5,
            discount: 25,
            grandTotal: 49 * 2 + 35 + 45 + 5 - 25
        },
        deliveryPartner: {
            name: "Rahul Kumar",
            phone: "+91 98765 12340",
            rating: 4.8,
            vehicle: "Bike"
        }
    });

    const getStatusColor = (status) => {
        const colors = {
            preparing: '#ffa500',
            on_the_way: '#2196f3',
            delivered: '#4caf50',
            cancelled: '#ff4444'
        };
        return colors[status] || '#666';
    };

    const getStatusSteps = () => {
        const steps = [
            { status: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
            { status: 'on_the_way', label: 'On the way', icon: '🚚' },
            { status: 'delivered', label: 'Delivered', icon: '✅' }
        ];

        if (order.status === 'cancelled') {
            return [{ status: 'cancelled', label: 'Cancelled', icon: '❌' }];
        }

        return steps.map(step => ({
            ...step,
            active: steps.findIndex(s => s.status === order.status) >= steps.findIndex(s => s.status === step.status)
        }));
    };

    const handleReorder = () => {
        Alert.alert(
            "🛒 Reorder",
            "Add all items from this order to cart?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Add to Cart", onPress: () => console.log("Items added to cart") }
            ]
        );
    };

    const handleContactSupport = () => {
        Alert.alert("📞 Contact Support", "Call customer support?");
    };

    const handleRateOrder = () => {
        Alert.alert("⭐ Rate Order", "How was your delivery experience?");
    };

    const SectionCard = ({ children, title, style }) => (
        <View style={[
            styles.sectionCard,
            {
                backgroundColor: isDark ? "rgba(18, 18, 18, 0.95)" : "rgba(255, 248, 240, 0.95)",
                borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"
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

    const statusSteps = getStatusSteps();

    return (
        <View style={[
            styles.container,
            { backgroundColor: isDark ? "#000" : "#f8f9fa" }
        ]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Order Header */}
                <SectionCard>
                    <View style={styles.orderHeader}>
                        <View>
                            <Text style={[
                                styles.orderId,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                Order #{order.id}
                            </Text>
                            <Text style={[
                                styles.orderDate,
                                { color: isDark ? '#888' : '#666' }
                            ]}>
                                Ordered on {new Date(order.orderDate).toLocaleString()}
                            </Text>
                        </View>
                        <View style={[
                            styles.statusBadge,
                            { backgroundColor: getStatusColor(order.status) + '20' }
                        ]}>
                            <Text style={[
                                styles.statusText,
                                { color: getStatusColor(order.status) }
                            ]}>
                                {order.statusText}
                            </Text>
                        </View>
                    </View>

                    {/* Status Timeline */}
                    <View style={styles.statusTimeline}>
                        {statusSteps.map((step, index) => (
                            <View key={step.status} style={styles.statusStep}>
                                <View style={styles.stepContent}>
                                    <View style={[
                                        styles.stepIcon,
                                        {
                                            backgroundColor: step.active
                                                ? getStatusColor(order.status)
                                                : (isDark ? '#333' : '#ddd')
                                        }
                                    ]}>
                                        <Text style={styles.stepIconText}>{step.icon}</Text>
                                    </View>
                                    <Text style={[
                                        styles.stepLabel,
                                        {
                                            color: step.active
                                                ? (isDark ? '#fff' : '#000')
                                                : (isDark ? '#666' : '#999')
                                        }
                                    ]}>
                                        {step.label}
                                    </Text>
                                </View>
                                {index < statusSteps.length - 1 && (
                                    <View style={[
                                        styles.stepConnector,
                                        {
                                            backgroundColor: step.active
                                                ? getStatusColor(order.status)
                                                : (isDark ? '#333' : '#ddd')
                                        }
                                    ]} />
                                )}
                            </View>
                        ))}
                    </View>

                    {order.status === 'delivered' && (
                        <View style={[
                            styles.deliveryInfo,
                            { backgroundColor: isDark ? "rgba(76, 175, 80, 0.1)" : "#e8f5e9" }
                        ]}>
                            <Text style={[
                                styles.deliveryInfoText,
                                { color: isDark ? '#4caf50' : '#2e7d32' }
                            ]}>
                                ✅ Delivered on {new Date(order.deliveryDate).toLocaleString()} • {order.deliveryTime}
                            </Text>
                        </View>
                    )}
                </SectionCard>

                {/* Delivery Address */}
                <SectionCard title="📍 Delivery Address" style={{ marginTop: 16 }}>
                    <View style={styles.addressContainer}>
                        <View style={styles.addressHeader}>
                            <Text style={[
                                styles.addressName,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                {order.address.name}
                            </Text>
                            <View style={[
                                styles.addressType,
                                { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)' }
                            ]}>
                                <Text style={[
                                    styles.addressTypeText,
                                    { color: isDark ? '#4caf50' : '#295e42' }
                                ]}>
                                    {order.address.type}
                                </Text>
                            </View>
                        </View>
                        <Text style={[
                            styles.addressText,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            {order.address.address}
                        </Text>
                        <Text style={[
                            styles.addressText,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            {order.address.city} - {order.address.pincode}
                        </Text>
                        <Text style={[
                            styles.addressPhone,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            📞 {order.address.phone}
                        </Text>
                    </View>
                </SectionCard>

                {/* Order Items */}
                <SectionCard title="🛒 Order Items" style={{ marginTop: 16 }}>
                    {order.items.map((item, index) => (
                        <View key={item.id} style={[
                            styles.orderItem,
                            index !== order.items.length - 1 && styles.orderItemBorder,
                            { borderBottomColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }
                        ]}>
                            <Image
                                source={{ uri: item.image }}
                                style={styles.itemImage}
                                resizeMode="cover"
                            />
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
                                <Text style={[
                                    styles.itemQuantity,
                                    { color: isDark ? '#888' : '#666' }
                                ]}>
                                    Qty: {item.quantity}
                                </Text>
                            </View>
                            <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
                        </View>
                    ))}
                </SectionCard>

                {/* Delivery Partner */}
                {order.deliveryPartner && (
                    <SectionCard title="🚚 Delivery Partner" style={{ marginTop: 16 }}>
                        <View style={styles.deliveryPartner}>
                            <View style={styles.partnerInfo}>
                                <View style={[
                                    styles.partnerAvatar,
                                    { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)' }
                                ]}>
                                    <Text style={styles.partnerAvatarText}>
                                        {order.deliveryPartner.name.split(' ').map(n => n[0]).join('')}
                                    </Text>
                                </View>
                                <View style={styles.partnerDetails}>
                                    <Text style={[
                                        styles.partnerName,
                                        { color: isDark ? '#fff' : '#000' }
                                    ]}>
                                        {order.deliveryPartner.name}
                                    </Text>
                                    <View style={styles.partnerMeta}>
                                        <Text style={[
                                            styles.partnerRating,
                                            { color: isDark ? '#ffd700' : '#f9a825' }
                                        ]}>
                                            ⭐ {order.deliveryPartner.rating}
                                        </Text>
                                        <Text style={[
                                            styles.partnerVehicle,
                                            { color: isDark ? '#888' : '#666' }
                                        ]}>
                                            • {order.deliveryPartner.vehicle}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.contactButton}>
                                <Text style={styles.contactButtonText}>Call</Text>
                            </TouchableOpacity>
                        </View>
                    </SectionCard>
                )}

                {/* Payment Info */}
                <SectionCard title="💳 Payment Information" style={{ marginTop: 16 }}>
                    <View style={styles.paymentInfo}>
                        <View style={styles.paymentRow}>
                            <Text style={[
                                styles.paymentLabel,
                                { color: isDark ? '#ccc' : '#666' }
                            ]}>
                                Payment Method
                            </Text>
                            <Text style={[
                                styles.paymentValue,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                {order.payment.method}
                            </Text>
                        </View>
                        <View style={styles.paymentRow}>
                            <Text style={[
                                styles.paymentLabel,
                                { color: isDark ? '#ccc' : '#666' }
                            ]}>
                                Payment Status
                            </Text>
                            <View style={[
                                styles.paymentStatus,
                                {
                                    backgroundColor: order.payment.status === 'Paid'
                                        ? (isDark ? 'rgba(76, 175, 80, 0.2)' : 'rgba(76, 175, 80, 0.1)')
                                        : (isDark ? 'rgba(255, 68, 68, 0.2)' : 'rgba(255, 68, 68, 0.1)')
                                }
                            ]}>
                                <Text style={[
                                    styles.paymentStatusText,
                                    {
                                        color: order.payment.status === 'Paid'
                                            ? (isDark ? '#4caf50' : '#2e7d32')
                                            : (isDark ? '#ff4444' : '#d32f2f')
                                    }
                                ]}>
                                    {order.payment.status}
                                </Text>
                            </View>
                        </View>
                        {order.payment.transactionId && (
                            <View style={styles.paymentRow}>
                                <Text style={[
                                    styles.paymentLabel,
                                    { color: isDark ? '#ccc' : '#666' }
                                ]}>
                                    Transaction ID
                                </Text>
                                <Text style={[
                                    styles.paymentValue,
                                    { color: isDark ? '#888' : '#666' }
                                ]}>
                                    {order.payment.transactionId}
                                </Text>
                            </View>
                        )}
                    </View>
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
                            ₹{order.summary.itemsTotal}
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
                            ₹{order.summary.packingFee}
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
                            -₹{order.summary.discount}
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
                            ₹{order.summary.grandTotal}
                        </Text>
                    </View>
                </SectionCard>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Actions */}
            <View style={[
                styles.bottomBar,
                {
                    backgroundColor: isDark ? "rgba(18, 18, 18, 0.95)" : "rgba(255, 248, 240, 0.95)",
                    borderTopColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"
                }
            ]}>
                <View style={styles.bottomActions}>
                    <TouchableOpacity
                        style={[
                            styles.secondaryButton,
                            {
                                backgroundColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"
                            }
                        ]}
                        onPress={handleContactSupport}
                    >
                        <Text style={[
                            styles.secondaryButtonText,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            Contact Support
                        </Text>
                    </TouchableOpacity>

                    {order.status === 'delivered' && (
                        <>
                            <TouchableOpacity
                                style={[
                                    styles.secondaryButton,
                                    {
                                        backgroundColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"
                                    }
                                ]}
                                onPress={handleRateOrder}
                            >
                                <Text style={[
                                    styles.secondaryButtonText,
                                    { color: isDark ? '#fff' : '#000' }
                                ]}>
                                    Rate Order
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleReorder}
                            >
                                <Text style={styles.primaryButtonText}>
                                    Reorder
                                </Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20, paddingTop: 10 },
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
    sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, letterSpacing: 0.3 },
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
    orderId: { fontSize: 20, fontWeight: '700' },
    orderDate: { fontSize: 14, marginTop: 4 },
    statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
    statusText: { fontSize: 12, fontWeight: '700' },
    statusTimeline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    statusStep: { alignItems: 'center', flex: 1 },
    stepContent: { alignItems: 'center' },
    stepIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
    stepIconText: { fontSize: 16, color: '#fff' },
    stepLabel: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
    stepConnector: { position: 'absolute', top: 20, right: -50, width: 100, height: 2, zIndex: -1 },
    deliveryInfo: { padding: 12, borderRadius: 8 },
    deliveryInfoText: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
    addressContainer: { gap: 8 },
    addressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    addressName: { fontSize: 16, fontWeight: '600' },
    addressType: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
    addressTypeText: { fontSize: 12, fontWeight: '600' },
    addressText: { fontSize: 14, lineHeight: 20 },
    addressPhone: { fontSize: 14, marginTop: 4 },
    orderItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
    orderItemBorder: { borderBottomWidth: 1 },
    itemImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
    itemDetails: { flex: 1 },
    itemName: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
    itemVariant: { fontSize: 13, marginBottom: 2 },
    itemQuantity: { fontSize: 13 },
    itemPrice: { fontSize: 16, fontWeight: '700', color: '#295e42' },
    deliveryPartner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    partnerInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    partnerAvatar: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    partnerAvatarText: { fontSize: 16, fontWeight: '700', color: '#295e42' },
    partnerDetails: { flex: 1 },
    partnerName: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
    partnerMeta: { flexDirection: 'row', alignItems: 'center' },
    partnerRating: { fontSize: 14, fontWeight: '600' },
    partnerVehicle: { fontSize: 14 },
    contactButton: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#295e42', borderRadius: 8 },
    contactButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
    paymentInfo: { gap: 12 },
    paymentRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    paymentLabel: { fontSize: 15 },
    paymentValue: { fontSize: 15, fontWeight: '500' },
    paymentStatus: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
    paymentStatusText: { fontSize: 12, fontWeight: '700' },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    summaryLabel: { fontSize: 15 },
    summaryValue: { fontSize: 15, fontWeight: '500' },
    summaryDivider: { height: 1, marginVertical: 8 },
    grandTotalLabel: { fontSize: 18, fontWeight: '700' },
    grandTotalValue: { fontSize: 20, fontWeight: '700', color: '#295e42' },
    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, borderTopWidth: 1, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 30 },
    bottomActions: { flexDirection: 'row', gap: 12 },
    primaryButton: { flex: 1, backgroundColor: '#295e42', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    secondaryButton: { paddingHorizontal: 16, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
    secondaryButtonText: { fontSize: 14, fontWeight: '600' },
});

export default OrderDetailsScreen;
