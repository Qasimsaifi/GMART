import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, useColorScheme } from 'react-native';
import CartItemCard from '../CartItemCard';
import CartSummary from '../CartSummary';

// Main Cart Screen
export default function CartScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    // Sample cart data
    const [cartItems, setCartItems] = useState([
        {
            id: '1',
            name: 'Premium Organic Green Tea',
            category: 'TEA',
            price: 299,
            originalPrice: 399,
            discount: '25% OFF',
            image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
            rating: 4.5,
            quantity: 2,
            deliveryTime: '2-3 days',
        },
        {
            id: '2',
            name: 'Assorted Herbal Tea Collection',
            category: 'TEA',
            price: 499,
            originalPrice: 699,
            discount: '30% OFF',
            image: 'https://images.unsplash.com/photo-1597318114237-b6768e04a1fc?w=400',
            rating: 4.7,
            quantity: 1,
            deliveryTime: '2-3 days',
        },
        {
            id: '3',
            name: 'Classic Earl Grey Tea',
            category: 'TEA',
            price: 249,
            image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400',
            rating: 4.3,
            quantity: 1,
            deliveryTime: 'Tomorrow',
        },
    ]);
    const router = useRouter();
    console.log('CartScreen rendering, items:', cartItems.length);

    const handleUpdateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const handleRemoveItem = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const handleCheckout = () => {
        console.log("hii")
        if (cartItems.length === 0) return;
        router.push('(screens)/Checkout')
    };

    const handleClearCart = () => {
        setCartItems([]);
    };

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? '#000' : '#fff', marginBottom: 90 }
            ]}
        >

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {cartItems.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyIcon}>🛒</Text>
                        <Text style={[
                            styles.emptyTitle,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            Your cart is empty
                        </Text>
                        <Text style={[
                            styles.emptySubtitle,
                            { color: isDark ? '#888' : '#666' }
                        ]}>
                            Add some products to get started
                        </Text>
                        <TouchableOpacity
                            style={styles.shopNowButton}
                            onPress={() => console.log('Navigate to shop')}
                        >
                            <Text style={styles.shopNowButtonText}>
                                Start Shopping
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.contentContainer}>
                        {/* Cart Items */}
                        <View style={styles.itemsContainer}>
                            <Text style={[
                                styles.sectionTitle,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                Items ({cartItems.length})
                            </Text>

                            {cartItems.map((item) => (
                                <CartItemCard
                                    key={item.id}
                                    item={item}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemoveItem}
                                    isDark={isDark}
                                />
                            ))}
                        </View>

                        {/* Cart Summary */}
                        <CartSummary
                            cartItems={cartItems}
                            isDark={isDark}
                            onCheckout={handleCheckout}
                        />
                    </View>
                )}
                <View style={{ height: 190, width: 90 }}></View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        height: "100%",
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
    },
    clearButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    clearButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ff4444',
    },
    scrollView: {
        width: '100%',
    },
    scrollContent: {
        padding: 16,
    },
    contentContainer: {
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
    itemsContainer: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
});
