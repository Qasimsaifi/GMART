import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

/**
 * BottomBar.jsx
 * Fixed bottom action bar with quantity selector and add to cart button
 */
const BottomBar = ({ price, quantity, onQuantityChange, onAddToCart, isDark }) => {
    return (
        <View style={[styles.bottomBar, {
            backgroundColor: isDark
                ? "rgba(18, 18, 18, 0.85)"
                : "rgba(255, 248, 240, 0.85)",
            borderTopColor: isDark ? '#2a2a2a' : '#e5e7eb'
        }]}>
            <View style={[styles.quantityContainer, { backgroundColor: isDark ? '#2a2a2a' : '#fff7ed' }]}>
                <TouchableOpacity
                    onPress={() => onQuantityChange(Math.max(1, quantity - 1))}
                    style={[styles.quantityButton, { backgroundColor: isDark ? '#3a3a3a' : '#fff' }]}
                >
                    <Ionicons name="remove" size={24} color="#295e42" />
                </TouchableOpacity>
                <Text style={[styles.quantityText, { color: isDark ? '#f5f5f5' : '#111827' }]}>
                    {quantity}
                </Text>
                <TouchableOpacity
                    onPress={() => onQuantityChange(quantity + 1)}
                    style={[styles.quantityButton, { backgroundColor: isDark ? '#3a3a3a' : '#fff' }]}
                >
                    <Ionicons name="add" size={24} color="#295e42" />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.addToCartButton} onPress={onAddToCart}>
                <Ionicons name="cart" size={22} color="#fff" />
                <Text style={styles.addToCartText}>
                    Add to Cart - ₹{price * quantity}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopWidth: 1,
        flexDirection: 'row',
        padding: 16,
        gap: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 10,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        paddingHorizontal: 4,
        paddingVertical: 4,
        gap: 8,
    },
    quantityButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityText: {
        fontSize: 18,
        fontWeight: '700',
        minWidth: 32,
        textAlign: 'center',
    },
    addToCartButton: {
        flex: 1,
        backgroundColor: '#295e42',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 8,
        shadowColor: '#295e42',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addToCartText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});

export default BottomBar;
