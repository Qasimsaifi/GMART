import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * ProductCarousel.jsx
 * Image carousel component with pagination, badges, and favorite button
 */
const ProductCarousel = ({ images, deliveryTime, discount, isFavorite, onFavoritePress, isDark }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <View style={[styles.carouselContainer, { backgroundColor: isDark ? '#1a1a1a' : '#fff5eb' }]}>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={(e) => {
                    const index = Math.round(e.nativeEvent.contentOffset.x / width);
                    setActiveIndex(index);
                }}
                scrollEventThrottle={16}
            >
                {images.map((image, index) => (
                    <Image
                        key={index}
                        source={{ uri: image }}
                        style={styles.carouselImage}
                        resizeMode="cover"
                    />
                ))}
            </ScrollView>

            {/* Pagination Dots */}
            <View style={styles.paginationDots}>
                {images.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            { backgroundColor: activeIndex === index ? '#fff' : 'rgba(255,255,255,0.5)' }
                        ]}
                    />
                ))}
            </View>

            {/* Delivery Badge */}
            {deliveryTime && (
                <View style={styles.deliveryBadge}>
                    <Ionicons name="time-outline" size={16} color="#fff" />
                    <Text style={styles.deliveryText}>{deliveryTime}</Text>
                </View>
            )}

            {/* Favorite Button */}
            <TouchableOpacity
                style={[styles.favoriteButton, { backgroundColor: isDark ? '#2a2a2a' : '#fff' }]}
                onPress={onFavoritePress}
            >
                <Ionicons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={28}
                    color={isFavorite ? "#ef4444" : (isDark ? "#fff" : "#374151")}
                />
            </TouchableOpacity>

            {/* Discount Badge */}
            {discount > 0 && (
                <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{discount}% OFF</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    carouselContainer: {
        width: width,
        height: 400,
        position: 'relative',
        marginTop: 85,
    },
    carouselImage: {
        width: width,
        height: 400,
    },
    paginationDots: {
        position: 'absolute',
        bottom: 16,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    deliveryBadge: {
        position: 'absolute',
        top: 16,
        left: 16,
        backgroundColor: '#22c55e',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 4,
    },
    deliveryText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    favoriteButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    discountBadge: {
        position: 'absolute',
        top: 72,
        left: 16,
        backgroundColor: '#ef4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    discountText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
});

export default ProductCarousel;
