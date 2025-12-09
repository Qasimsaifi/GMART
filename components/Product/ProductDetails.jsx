import { Ionicons } from '@expo/vector-icons';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * ProductDetails.jsx
 * Main product information component including:
 * - Title, rating, and category
 * - Price and savings
 * - Variant/size selection
 * - Product benefits
 * - Description
 * - Delivery information
 */
const ProductDetails = ({ product, selectedVariant, onVariantSelect, isDark }) => {
    return (
        <View style={styles.productDetailsContainer}>
            {/* Title and Rating */}
            <View style={styles.section}>
                <Text style={styles.category}>{product.category}</Text>
                <Text style={[styles.productName, { color: isDark ? '#f5f5f5' : '#111827' }]}>
                    {product.name}
                </Text>
                <View style={styles.ratingContainer}>
                    <View style={styles.ratingBadge}>
                        <Ionicons name="star" size={16} color="#fff" />
                        <Text style={styles.ratingText}>{product.rating}</Text>
                    </View>
                    <Text style={[styles.reviewsText, { color: isDark ? '#9ca3af' : '#6b7280' }]}>
                        {product.reviews} reviews
                    </Text>
                </View>
            </View>

            {/* Price */}
            <View style={styles.priceContainer}>
                <Text style={[styles.price, { color: isDark ? '#f5f5f5' : '#111827' }]}>
                    ₹{product.price}
                </Text>
                <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
                <Text style={styles.savings}>Save ₹{product.originalPrice - product.price}</Text>
            </View>

            {/* Variant Selection */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: isDark ? '#e5e7eb' : '#374151' }]}>
                    Select Size
                </Text>
                <View style={styles.variantsContainer}>
                    {product.variants.map((variant) => (
                        <TouchableOpacity
                            key={variant}
                            onPress={() => onVariantSelect(variant)}
                            style={[
                                styles.variantButton,
                                {
                                    backgroundColor: selectedVariant === variant ? '#295e42' : (isDark ? '#2a2a2a' : '#fff'),
                                    borderColor: selectedVariant === variant ? '#295e42' : (isDark ? '#3a3a3a' : '#e5e7eb')
                                }
                            ]}
                        >
                            <Text style={[
                                styles.variantText,
                                { color: selectedVariant === variant ? '#fff' : (isDark ? '#e5e7eb' : '#374151') }
                            ]}>
                                {variant}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Benefits */}
            <View style={styles.benefitsContainer}>
                {product.benefits.map((benefit, index) => (
                    <View
                        key={index}
                        style={[styles.benefitItem, { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.25)' : '#f0fdf4' }]}
                    >
                        <Ionicons name="shield-checkmark" size={20} color="#16a34a" />
                        <Text style={[styles.benefitText, { color: isDark ? '#4caf50' : '#166534' }]}>
                            {benefit}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Description */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, {
                    color: isDark ? '#f5f5f5' : '#111827',
                    fontSize: 18,
                    textTransform: 'uppercase'
                }]}>
                    About this product
                </Text>
                <Text style={[styles.description, { color: isDark ? '#9ca3af' : '#6b7280' }]}>
                    {product.description}
                </Text>
            </View>

            {/* Delivery Info */}
            <View style={[styles.deliveryInfo, {
                backgroundColor: isDark ? 'rgba(41, 37, 36, 0.5)' : '#fff7ed',
                borderColor: isDark ? 'rgba(251, 146, 60, 0.3)' : '#fed7aa'
            }]}>
                <View style={styles.deliveryIconContainer}>
                    <Ionicons name="car-outline" size={28} color="#fff" />
                </View>
                <View style={styles.deliveryTextContainer}>
                    <Text style={[styles.deliveryTitle, { color: isDark ? '#f5f5f5' : '#111827' }]}>
                        Lightning Fast Delivery
                    </Text>
                    <Text style={[styles.deliverySubtitle, { color: isDark ? '#9ca3af' : '#6b7280' }]}>
                        Get it delivered in just 10 minutes!
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    productDetailsContainer: {
        marginBottom: 24,
    },
    section: {
        marginBottom: 24,
    },
    category: {
        fontSize: 14,
        fontWeight: '600',
        color: '#295e42',
        marginBottom: 4,
    },
    productName: {
        fontSize: 26,
        fontWeight: '700',
        marginBottom: 8,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#22c55e',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        gap: 4,
    },
    ratingText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    reviewsText: {
        fontSize: 14,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 12,
        marginBottom: 24,
    },
    price: {
        fontSize: 32,
        fontWeight: '700',
    },
    originalPrice: {
        fontSize: 18,
        color: '#9ca3af',
        textDecorationLine: 'line-through',
    },
    savings: {
        fontSize: 14,
        color: '#16a34a',
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 12,
    },
    variantsContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    variantButton: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 2,
    },
    variantText: {
        fontSize: 16,
        fontWeight: '600',
    },
    benefitsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 10,
        gap: 8,
        width: (width - 52) / 2,
    },
    benefitText: {
        fontSize: 13,
        fontWeight: '600',
        flex: 1,
    },
    description: {
        fontSize: 15,
        lineHeight: 24,
    },
    deliveryInfo: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        borderWidth: 1,
        gap: 12,
    },
    deliveryIconContainer: {
        backgroundColor: '#295e42',
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deliveryTextContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    deliveryTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
    deliverySubtitle: {
        fontSize: 14,
    },
});

export default ProductDetails;
