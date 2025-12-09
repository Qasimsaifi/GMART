import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
const SearchProductCard = ({ product, onPress, onAddToCart, isDark }) => (
    <TouchableOpacity
        style={[
            styles.productCard,
            {
                backgroundColor: isDark
                    ? "rgba(18, 18, 18, 0.95)"
                    : "rgba(255, 248, 240, 0.95)",
                borderColor: isDark
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
            }
        ]}
        onPress={onPress}
        activeOpacity={0.7}
    >
        <View style={styles.imageContainer}>
            <Image
                source={{ uri: product.image }}
                style={styles.productImage}
                resizeMode="cover"
            />

            {product.discount && (
                <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{product.discount}</Text>
                </View>
            )}

            <TouchableOpacity
                style={[
                    styles.wishlistButton,
                    { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.9)' }
                ]}
                onPress={(e) => {
                    e.stopPropagation();
                }}
            >
                <Text style={styles.wishlistIcon}>♡</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.cardContent}>
            {product.category && (
                <Text style={[
                    styles.categoryText,
                    { color: isDark ? '#888' : '#666' }
                ]}>
                    {product.category}
                </Text>
            )}

            <Text
                style={[
                    styles.productName,
                    { color: isDark ? '#fff' : '#000' }
                ]}
                numberOfLines={2}
            >
                {product.name}
            </Text>

            {product.rating && (
                <View style={styles.ratingRow}>
                    <Text style={styles.starIcon}>⭐</Text>
                    <Text style={[
                        styles.ratingText,
                        { color: isDark ? '#ffd700' : '#f9a825' }
                    ]}>
                        {product.rating}
                    </Text>
                    {product.reviews && (
                        <Text style={[
                            styles.reviewsText,
                            { color: isDark ? '#888' : '#999' }
                        ]}>
                            ({product.reviews})
                        </Text>
                    )}
                </View>
            )}

            <View style={styles.priceRow}>
                <Text style={styles.price}>₹{product.price}</Text>
                {product.originalPrice && (
                    <Text style={[
                        styles.originalPrice,
                        { color: isDark ? '#888' : '#999' }
                    ]}>
                        ₹{product.originalPrice}
                    </Text>
                )}
            </View>

            {product.deliveryTime && (
                <View style={[
                    styles.deliveryBadge,
                    { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : '#e8f5e9' }
                ]}>
                    <Text style={[
                        styles.deliveryText,
                        { color: isDark ? '#4caf50' : '#2e7d32' }
                    ]}>
                        ⚡ {product.deliveryTime}
                    </Text>
                </View>
            )}

            <TouchableOpacity
                style={styles.addToCartButton}
                onPress={(e) => {
                    e.stopPropagation();
                    onAddToCart && onAddToCart(product);
                }}
                activeOpacity={0.8}
            >
                <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
        </View>
    </TouchableOpacity>
);

export default function SearchScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [recentSearches, setRecentSearches] = useState([
        'Milk',
        'Bread',
        'Eggs',
        'Fresh Vegetables',
        'Fruits',
        'Butter',
        'Cheese'
    ]);
    const [searchResults, setSearchResults] = useState([]);

    const mockProducts = [
        {
            id: '1',
            name: 'Organic Fresh Milk',
            category: 'Dairy',
            price: 65,
            originalPrice: 75,
            discount: '13% OFF',
            rating: 4.5,
            reviews: 234,
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300',
            deliveryTime: '10 min'
        },
        {
            id: '2',
            name: 'Whole Wheat Bread',
            category: 'Bakery',
            price: 45,
            originalPrice: 50,
            discount: '10% OFF',
            rating: 4.2,
            reviews: 189,
            image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=300',
            deliveryTime: '10 min'
        },
        {
            id: '3',
            name: 'Farm Fresh Eggs - 12 Pieces',
            category: 'Dairy',
            price: 90,
            rating: 4.7,
            reviews: 456,
            image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300',
            deliveryTime: '10 min'
        },
        {
            id: '4',
            name: 'Fresh Tomatoes',
            category: 'Vegetables',
            price: 40,
            rating: 4.3,
            reviews: 167,
            image: 'https://images.unsplash.com/photo-1546470427-e212d7d0b7e8?w=300',
            deliveryTime: '10 min'
        },
        {
            id: '5',
            name: 'Fresh Bananas',
            category: 'Fruits',
            price: 50,
            rating: 4.4,
            reviews: 201,
            image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
            deliveryTime: '10 min'
        },
        {
            id: '6',
            name: 'Cheddar Cheese',
            category: 'Dairy',
            price: 120,
            originalPrice: 140,
            discount: '14% OFF',
            rating: 4.6,
            reviews: 178,
            image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300',
            deliveryTime: '10 min'
        }
    ];

    const handleSearch = (query) => {
        setSearchQuery(query);
        if (query.length > 0) {
            const results = mockProducts.filter(product =>
                product.name.toLowerCase().includes(query.toLowerCase()) ||
                product.category.toLowerCase().includes(query.toLowerCase())
            );
            setSearchResults(results);
        } else {
            setSearchResults([]);
        }
    };

    const handleRecentSearch = (search) => {
        setSearchQuery(search);
        handleSearch(search);
    };

    const handleClearRecent = () => {
        setRecentSearches([]);
    };

    const handleAddToCart = (product) => {
        console.log('Added to cart:', product.name);
    };

    const handleProductPress = (product) => {
        console.log('Product pressed:', product.name);
        router.push('(screens)/ProductDetails')
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
    };

    return (
        <View style={[
            styles.container,
            { backgroundColor: isDark ? "#000" : "#f8f9fa" }
        ]}>
            {/* Search Header */}
            <View style={[
                styles.searchHeader,

            ]}>
                <View style={styles.searchInputContainer}>
                    <Text onPress={() => router.back()} style={styles.searchIcon}><Ionicons name='arrow-back' size={24} /></Text>

                    <TextInput
                        style={[
                            styles.searchInput,
                            {
                                color: isDark ? '#fff' : '#000',

                                backgroundColor: isDark
                                    ? "rgba(18, 18, 18, 0.95)"
                                    : "rgba(255, 248, 240, 0.95)",
                                borderColor: isDark
                                    ? "rgba(255, 255, 255, 0.1)"
                                    : "rgba(0, 0, 0, 0.05)",

                            }
                        ]}
                        placeholder="Search for products..."
                        placeholderTextColor={isDark ? '#888' : '#999'}
                        value={searchQuery}
                        onChangeText={handleSearch}
                        autoFocus={true}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
                            <Text style={[styles.clearText, { color: isDark ? '#888' : '#666' }]}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Recent Searches */}
                {searchQuery.length === 0 && recentSearches.length > 0 && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                                Recent Searches
                            </Text>
                            <TouchableOpacity onPress={handleClearRecent}>
                                <Text style={[styles.clearAllText, { color: isDark ? '#888' : '#666' }]}>
                                    Clear All
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.recentSearchesContainer}>
                            {recentSearches.map((search, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.recentSearchChip,
                                        {
                                            backgroundColor: isDark
                                                ? "rgba(18, 18, 18, 0.95)"
                                                : "rgba(255, 248, 240, 0.95)",
                                            borderColor: isDark
                                                ? "rgba(255, 255, 255, 0.1)"
                                                : "rgba(0, 0, 0, 0.05)",
                                        }
                                    ]}
                                    onPress={() => handleRecentSearch(search)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.chipIcon}>🕒</Text>
                                    <Text style={[styles.chipText, { color: isDark ? '#fff' : '#000' }]}>
                                        {search}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {/* Search Results */}
                {searchQuery.length > 0 && (
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                            {searchResults.length > 0 ? `${searchResults.length} Results` : 'No Results'}
                        </Text>

                        {searchResults.length > 0 ? (
                            <View style={styles.productsGrid}>
                                {searchResults.map((product) => (
                                    <View key={product.id} style={styles.productWrapper}>
                                        <SearchProductCard
                                            product={product}
                                            onPress={() => handleProductPress(product)}
                                            onAddToCart={handleAddToCart}
                                            isDark={isDark}
                                        />
                                    </View>
                                ))}
                            </View>
                        ) : (
                            <View style={[
                                styles.noResultsCard,
                                {
                                    backgroundColor: isDark
                                        ? "rgba(18, 18, 18, 0.95)"
                                        : "rgba(255, 248, 240, 0.95)",
                                    borderColor: isDark
                                        ? "rgba(255, 255, 255, 0.1)"
                                        : "rgba(0, 0, 0, 0.05)",
                                }
                            ]}>
                                <Text style={styles.noResultsIcon}>🔍</Text>
                                <Text style={[styles.noResultsTitle, { color: isDark ? '#fff' : '#000' }]}>
                                    No products found
                                </Text>
                                <Text style={[styles.noResultsText, { color: isDark ? '#888' : '#666' }]}>
                                    Try searching with different keywords
                                </Text>
                            </View>
                        )}
                    </View>
                )}

                {/* Trending Section */}
                {searchQuery.length === 0 && (
                    <View style={styles.section}>
                        <View style={styles.trendingHeader}>
                            <Text style={styles.trendingIcon}>🔥</Text>
                            <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
                                Trending Now
                            </Text>
                        </View>
                        <View style={styles.productsGrid}>
                            {mockProducts.slice(0, 6).map((product) => (
                                <View key={product.id} style={styles.productWrapper}>
                                    <SearchProductCard
                                        product={product}
                                        onPress={() => handleProductPress(product)}
                                        onAddToCart={handleAddToCart}
                                        isDark={isDark}
                                    />
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                <View style={{ height: 280 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        // flex: 1,
    },
    searchHeader: {
        padding: 15,
        paddingTop: 60,
        // borderBottomWidth: 1,
    },
    searchInputContainer: {
        position: 'relative',
    },
    searchIcon: {
        position: 'absolute',
        top: 22,
        left: 22,
        paddingRight: 22,
        zIndex: 1,
        fontSize: 20,
    },
    searchInput: {
        height: 70,
        borderRadius: 40,
        paddingHorizontal: 60,
        paddingLeft: 58,
        paddingRight: 48,
        fontSize: 16,
        fontWeight: '500',
        borderWidth: 1,
    },
    clearButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    clearText: {
        fontSize: 16,
        fontWeight: '600',
    },
    scrollView: {
        // flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    section: {
        marginBottom: 32,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    clearAllText: {
        fontSize: 14,
        fontWeight: '600',
    },
    recentSearchesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    recentSearchChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 24,
        borderWidth: 1,
        gap: 6,
    },
    chipIcon: {
        fontSize: 14,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    trendingHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    trendingIcon: {
        fontSize: 24,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    productWrapper: {
        width: '48%',
        marginBottom: 16,
    },
    noResultsCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 60,
        alignItems: 'center',
    },
    noResultsIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    noResultsTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
    },
    noResultsText: {
        fontSize: 15,
        textAlign: 'center',
    },
    // Product Card Styles
    productCard: {
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 0.2,
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: 140,
        backgroundColor: '#f5f5f5',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    discountBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: '#ff4444',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    discountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    wishlistButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    wishlistIcon: {
        fontSize: 16,
        color: '#ff4444',
    },
    cardContent: {
        padding: 12,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        lineHeight: 18,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 8,
    },
    starIcon: {
        fontSize: 12,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
    },
    reviewsText: {
        fontSize: 11,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    price: {
        fontSize: 18,
        fontWeight: '700',
        color: '#295e42',
    },
    originalPrice: {
        fontSize: 13,
        textDecorationLine: 'line-through',
    },
    deliveryBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    deliveryText: {
        fontSize: 11,
        fontWeight: '600',
    },
    addToCartButton: {
        backgroundColor: '#295e42',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    addToCartText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
    },
});
