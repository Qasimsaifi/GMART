import { Ionicons } from '@expo/vector-icons';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * RelatedProductCard.jsx
 * Individual product card component for related products
 * Used in horizontal scroll lists
 */
const RelatedProductCard = ({ product, isDark, onPress }) => {
    return (
        <TouchableOpacity
            style={[styles.relatedCard, {
                backgroundColor: isDark ? 'rgba(18, 18, 18, 0.95)' : '#fff',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : '#f3f4f6'
            }]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.relatedImageWrapper}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.relatedImage}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.relatedInfo}>
                <Text
                    style={[styles.relatedName, { color: isDark ? '#f5f5f5' : '#111827' }]}
                    numberOfLines={2}
                >
                    {product.name}
                </Text>
                <View style={styles.relatedFooter}>
                    <Text style={[styles.relatedPrice, { color: isDark ? '#f5f5f5' : '#111827' }]}>
                        ₹{product.price}
                    </Text>
                    <TouchableOpacity style={styles.relatedAddButton}>
                        <Ionicons name="add" size={18} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    relatedCard: {
        width: (width - 60) / 2,
        borderRadius: 14,
        overflow: 'hidden',
        borderWidth: 1,
        marginRight: 12,
    },
    relatedImageWrapper: {
        width: '100%',
        aspectRatio: 1.3,
        backgroundColor: '#f5f5f5',
    },
    relatedImage: {
        width: '100%',
        height: '100%',
    },
    relatedInfo: {
        padding: 10,
    },
    relatedName: {
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 6,
        lineHeight: 18,
        minHeight: 36,
    },
    relatedFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    relatedPrice: {
        fontSize: 15,
        fontWeight: '700',
    },
    relatedAddButton: {
        backgroundColor: '#295e42',
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default RelatedProductCard;
