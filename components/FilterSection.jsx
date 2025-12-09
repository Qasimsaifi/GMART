import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import FilterChip from './FilterChip';
import { FilterProductCard } from './FilterProductCard';

const FilterSection = () => {
    const [selectedFilter, setSelectedFilter] = useState('Under ₹50');
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    const filters = [
        'Under ₹50',
        'Under ₹100',
        'Under ₹200',
        'Fast Delivery',
        'Popular Now',
        'On Offer',
        'New Arrivals',
    ];
    function handleOnClick(productsGrid) {
        router.push('(screens)/ProductDetails')
    }
    // Demo product data
    const allProducts = [
        {
            id: 1,
            name: 'Amul Butter',
            price: 48,
            originalPrice: 55,
            image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80',
            tag: 'Fast Pick',
            discount: '10% OFF',
        },
        {
            id: 2,
            name: 'Parle-G Biscuits',
            price: 10,
            image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
            tag: 'Popular',
        },
        {
            id: 3,
            name: 'Maggi Noodles',
            price: 25,
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80',
            discount: '15% OFF',
        },
        {
            id: 4,
            name: 'Tata Tea Premium',
            price: 120,
            image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80',
            tag: 'On Offer',
            discount: '₹10 OFF',
        },
        {
            id: 5,
            name: 'Surf Excel',
            price: 190,
            image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&q=80',
            tag: 'New Arrival',
        },
        {
            id: 6,
            name: 'Britannia Bread',
            price: 35,
            originalPrice: 42,
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
            discount: '15% OFF',
        },
        {
            id: 7,
            name: 'Mother Dairy Milk',
            price: 28,
            image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80',
            tag: 'Fast Pick',
        },
        {
            id: 8,
            name: 'Lay\'s Chips',
            price: 20,
            image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80',
            tag: 'Popular',
        },
        {
            id: 9,
            name: 'Coca Cola',
            price: 40,
            originalPrice: 45,
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80',
            discount: '10% OFF',
        },
        {
            id: 10,
            name: 'Haldiram Namkeen',
            price: 50,
            image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80',
            tag: 'Popular',
        },
        {
            id: 11,
            name: 'Dairy Milk Chocolate',
            price: 45,
            image: 'https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?w=400&q=80',
            tag: 'On Offer',
        },
        {
            id: 12,
            name: 'Red Label Tea',
            price: 95,
            originalPrice: 110,
            image: 'https://images.unsplash.com/photo-1563822249366-fb6c9e32b43b?w=400&q=80',
            discount: '₹15 OFF',
        },
        {
            id: 13,
            name: 'Colgate Toothpaste',
            price: 85,
            image: 'https://images.unsplash.com/photo-1622372738946-62e02505feb3?w=400&q=80',
            tag: 'New Arrival',
        },
        {
            id: 14,
            name: 'Sunfeast Cookies',
            price: 30,
            image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80',
            tag: 'Popular',
        },
        {
            id: 15,
            name: 'Fortune Oil',
            price: 175,
            originalPrice: 195,
            image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
            discount: '10% OFF',
        },
    ];

    // Filtering logic
    const filteredProducts = allProducts.filter((p) => {
        switch (selectedFilter) {
            case 'Under ₹50': return p.price <= 50;
            case 'Under ₹100': return p.price <= 100;
            case 'Under ₹200': return p.price <= 200;
            case 'Fast Delivery': return p.tag?.includes('Fast');
            case 'Popular Now': return p.tag?.includes('Popular');
            case 'On Offer': return p.discount || p.tag?.includes('Offer');
            case 'New Arrivals': return p.tag?.includes('New');
            default: return true;
        }
    });

    // Create rows of 2 products each
    const rows = [];
    for (let i = 0; i < filteredProducts.length; i += 2) {
        rows.push(filteredProducts.slice(i, i + 2));
    }

    return (
        <View style={styles.container}>
            {/* Filter Chips Section */}
            <View style={styles.filterChipsContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScrollContent}
                >
                    {filters.map((item) => (
                        <FilterChip
                            key={item}
                            label={item}
                            isSelected={selectedFilter === item}
                            onPress={() => setSelectedFilter(item)}
                            selectedBg="#295e42"
                            unselectedBg={
                                isDark ? "rgba(255,255,255,0.08)" : "#F0F0F0"
                            }
                            selectedColor="#FFF"
                            unselectedColor={isDark ? "#EEE" : "#333"}
                            borderColor={
                                isDark ? "rgba(255,255,255,0.08)" : "#E0E0E0"
                            }
                        />
                    ))}
                </ScrollView>
            </View>

            {/* Products Grid Section */}
            <View style={styles.productsGrid}>
                {filteredProducts.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={[styles.emptyText, { color: isDark ? '#999' : '#666' }]}>
                            No products found
                        </Text>
                    </View>
                ) : (
                    rows.map((row, rowIndex) => (
                        <View key={rowIndex} style={styles.row}>
                            {row.map((item) => (
                                <View key={item.id} style={styles.cardWrapper}>
                                    <FilterProductCard
                                        product={item}
                                        onPress={() => handleOnClick('Pressed:', item.name)}
                                    />
                                </View>
                            ))}
                            {row.length === 1 && <View style={styles.cardWrapper} />}
                        </View>
                    ))
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        paddingHorizontal: 16,
        paddingBottom: 30,
    },
    filterChipsContainer: {
        marginBottom: 20,
    },
    filterScrollContent: {
        paddingRight: 16,
        paddingVertical: 4,
    },
    productsGrid: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    cardWrapper: {
        flex: 0.48,
        maxWidth: '48%',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '500',
    },
});

export default FilterSection;
