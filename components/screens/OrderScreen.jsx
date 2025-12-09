import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    useColorScheme
} from 'react-native';
import { supabase } from '../../lib/supabase';
import OrderFilterTabs from '../OrderFilterTabs';
import OrderItemCard from '../OrderItemCard';

export default function OrdersScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    const [activeFilter, setActiveFilter] = useState('All');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        getCurrentUser();
    }, []);

    useEffect(() => {
        if (userId) {
            fetchOrders();
        }
    }, [userId, activeFilter]);

    const getCurrentUser = async () => {
        try {
            const { data: { user }, error: userError } = await supabase.auth.getUser();

            if (userError) throw userError;

            if (user) {
                setUserId(user.id);
            } else {
                router.push('/auth/login');
            }
        } catch (error) {
            console.error('Error getting user:', error.message);
            setError('Failed to get user information');
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        try {
            // Simple query to fetch only orders data
            let query = supabase
                .from('orders')
                .select('*') // Only fetch orders, no join with order_items
                .eq('user_id', userId)
                .order('created_at', { ascending: false });

            // Apply status filter if not "All"
            if (activeFilter !== 'All') {
                query = query.eq('status', activeFilter);
            }

            const { data: ordersData, error: ordersError } = await query;

            if (ordersError) throw ordersError;

            // Format the data
            const formattedOrders = (ordersData || []).map(order => ({
                id: order.id,
                order_number: order.order_number,
                user_id: order.user_id,
                status: order.status,
                status_text: order.status_text,
                delivery_address_id: order.delivery_address_id,
                delivery_time: order.delivery_time,
                delivery_instructions: order.delivery_instructions,
                payment_method: order.payment_method,
                payment_status: order.payment_status,
                transaction_id: order.transaction_id,
                items_total: parseFloat(order.items_total),
                delivery_fee: parseFloat(order.delivery_fee || 0),
                packing_fee: parseFloat(order.packing_fee || 0),
                discount_amount: parseFloat(order.discount_amount || 0),
                grand_total: parseFloat(order.grand_total),
                promotion_id: order.promotion_id,
                order_date: order.order_date,
                delivery_date: order.delivery_date,
                delivered_at: order.delivered_at,
                created_at: order.created_at,
                updated_at: order.updated_at,
            }));

            setOrders(formattedOrders);
        } catch (error) {
            console.error('Error fetching orders:', error.message);
            setError('Failed to load orders. Please try again.');
            setOrders([]);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = () => {
        setRefreshing(true);
        if (userId) {
            fetchOrders();
        } else {
            getCurrentUser();
        }
    };

    const filteredOrders = activeFilter === 'All'
        ? orders
        : orders.filter(order => order.status === activeFilter);

    if (loading && !refreshing) {
        return (
            <View style={[styles.loadingContainer, { backgroundColor: isDark ? '#000' : '#fff' }]}>
                <ActivityIndicator size="large" color="#295e42" />
                <Text style={[styles.loadingText, { color: isDark ? '#fff' : '#000' }]}>
                    Loading your orders...
                </Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={[styles.errorContainer, { backgroundColor: isDark ? '#000' : '#fff' }]}>
                <Text style={styles.errorIcon}>⚠️</Text>
                <Text style={[styles.errorTitle, { color: isDark ? '#fff' : '#000' }]}>
                    Something went wrong
                </Text>
                <Text style={[styles.errorSubtitle, { color: isDark ? '#888' : '#666' }]}>
                    {error}
                </Text>
                <TouchableOpacity
                    style={styles.retryButton}
                    onPress={handleRefresh}
                >
                    <Text style={styles.retryButtonText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? '#000' : '#fff' },
            ]}
        >
            <OrderFilterTabs
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                isDark={isDark}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor={isDark ? '#fff' : '#000'}
                        colors={[isDark ? '#fff' : '#295e42']}
                    />
                }
            >
                {filteredOrders.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyIcon}>📦</Text>
                        <Text
                            style={[
                                styles.emptyTitle,
                                { color: isDark ? '#fff' : '#000' },
                            ]}
                        >
                            No {activeFilter !== 'All' ? activeFilter.toLowerCase() : ''} orders found
                        </Text>
                        <Text
                            style={[
                                styles.emptySubtitle,
                                { color: isDark ? '#888' : '#666' },
                            ]}
                        >
                            {activeFilter === 'All'
                                ? 'Start shopping to see your orders here'
                                : `You don't have any ${activeFilter.toLowerCase()} orders`}
                        </Text>
                        <TouchableOpacity
                            style={styles.shopNowButton}
                            onPress={() => router.push('/')}
                        >
                            <Text style={styles.shopNowButtonText}>Start Shopping</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.ordersContainer}>
                        <Text
                            style={[
                                styles.ordersCountText,
                                { color: isDark ? '#888' : '#666' },
                            ]}
                        >
                            {filteredOrders.length} {filteredOrders.length === 1 ? 'Order' : 'Orders'}
                        </Text>

                        <View style={styles.ordersGrid}>
                            {filteredOrders.map(order => (
                                <View key={order.id} style={{ width: '100%', marginBottom: 16 }}>
                                    <OrderItemCard
                                        order={order}
                                        cardWidth={styles.orderCard.width}
                                    />
                                </View>
                            ))}
                        </View>
                    </View>
                )}
                <View style={{ height: 210, width: 90 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        fontWeight: '500',
    },
    errorContainer: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    errorSubtitle: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    retryButton: {
        backgroundColor: '#295e42',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 10,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    scrollView: {
        width: '100%',
        // flex: 1,
    },
    scrollContent: {
        padding: 12,
        paddingBottom: 20,
    },
    ordersContainer: {
        width: '100%',
    },
    ordersCountText: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    ordersGrid: {
        width: '100%',
    },
    orderCard: {
        width: '100%',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 80,
        minHeight: 400,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 24,
        textAlign: 'center',
        paddingHorizontal: 32,
    },
    shopNowButton: {
        backgroundColor: '#295e42',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 10,
    },
    shopNowButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});
