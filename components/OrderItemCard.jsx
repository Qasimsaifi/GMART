import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';


const formatDateTime = (value) => {
    if (!value) return null;
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleString();
};

const formatMoney = (value) => {
    if (value === null || value === undefined) return '0.00';
    try {
        return value.toFixed(2);
    } catch {
        return String(value);
    }
};

const OrderItemCard = ({ order, cardWidth = 180 }) => {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const {
        status,
        status_text,
        order_number,
        delivery_time,
        payment_method,
        payment_status,
        grand_total,
        order_date,
    } = order || {};

    const orderDateFormatted = formatDateTime(order_date);

    let statusColor = '#ffa500';
    if (status === 'Cancelled') statusColor = '#ff4444';
    else if (status === 'Delivered') statusColor = '#4caf50';
    else if (status === 'Processing') statusColor = '#ffa500';
    else if (status === 'Shipped') statusColor = '#2196f3';
    else if (status === 'Pending' || status === 'pending') statusColor = '#ffa500';

    const pm =
        payment_method && typeof payment_method === 'string'
            ? payment_method.toUpperCase()
            : '';
    const ps =
        payment_status && typeof payment_status === 'string'
            ? payment_status.toUpperCase()
            : '';

    return (
        <TouchableOpacity
            style={[
                styles.card,
                {
                    width: cardWidth,
                    backgroundColor: isDark
                        ? 'rgba(18,18,18,0.95)'
                        : 'rgba(255,248,240,0.95)',
                    borderColor: isDark
                        ? 'rgba(255,255,255,0.1)'
                        : 'rgba(0,0,0,0.05)',
                },
            ]}
            onPress={() =>
                router.push({
                    pathname: '(screens)/OrderDetails',
                    params: {
                        order: JSON.stringify(order),
                    },
                })
            }
            activeOpacity={0.7}
        >
            {status && (
                <View
                    style={[
                        styles.statusBadge,
                        {
                            backgroundColor: statusColor,
                        },
                    ]}
                >
                    <Text style={styles.statusText}>
                        {status_text || status}
                    </Text>
                </View>
            )}

            <View style={styles.cardContent}>
                <View style={styles.topSection}>
                    {order_number && (
                        <Text
                            style={[
                                styles.orderNumberText,
                                { color: isDark ? '#fff' : '#000' },
                            ]}
                            numberOfLines={1}
                        >
                            #{order_number}
                        </Text>
                    )}

                    {orderDateFormatted && (
                        <Text
                            style={[
                                styles.subText,
                                { color: isDark ? '#aaa' : '#777' },
                            ]}
                            numberOfLines={1}
                        >
                            Placed on {orderDateFormatted}
                        </Text>
                    )}

                    {delivery_time !== null && delivery_time !== undefined && (
                        <Text
                            style={[
                                styles.subText,
                                { color: isDark ? '#bbb' : '#555' },
                            ]}
                            numberOfLines={1}
                        >
                            ETA {delivery_time} min
                        </Text>
                    )}
                </View>

                <View style={styles.middleSection}>
                    <Text
                        style={[
                            styles.totalLabel,
                            { color: isDark ? '#bbb' : '#777' },
                        ]}
                    >
                        Grand Total
                    </Text>
                    <Text style={styles.totalValue}>
                        ₹{formatMoney(grand_total)}
                    </Text>
                </View>

                {(pm || ps) && (
                    <View style={styles.paymentBadge}>
                        <Text style={styles.paymentText}>
                            {pm}
                            {pm && ps ? ' • ' : ''}
                            {ps}
                        </Text>
                    </View>
                )}

                <TouchableOpacity
                    style={[styles.primaryButton, { backgroundColor: '#295e42' }]}
                    onPress={() =>
                        router.push({
                            pathname: '(screens)/OrderDetails',
                            params: {
                                order: JSON.stringify(order),
                            },
                        })
                    }
                    activeOpacity={0.8}
                >
                    <Text style={styles.primaryButtonText}>View Details</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flex: 1,
        height: 220,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        marginBottom: 8,
        padding: 12,
    },
    statusBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
        zIndex: 2,
    },
    statusText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'space-between',
    },
    topSection: {
        gap: 4,
        marginBottom: 10,
    },
    orderNumberText: {
        fontSize: 14,
        fontWeight: '700',
    },
    subText: {
        fontSize: 11,
        fontWeight: '500',
    },
    middleSection: {
        marginBottom: 10,
    },
    totalLabel: {
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 2,
    },
    totalValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#295e42',
    },
    paymentBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: 'rgba(0,0,0,0.06)',
        marginBottom: 10,
    },
    paymentText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#333',
    },
    primaryButton: {
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
    },
});

export default OrderItemCard;
