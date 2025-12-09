import { ScrollView, StyleSheet, Text, View } from 'react-native';
import RelatedProductCard from './RelatedProductCard';

/**
 * RelatedProducts.jsx
 * Section component that displays a horizontal scrolling list of related products
 */
const RelatedProducts = ({ products, isDark }) => {
    return (
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, {
                color: isDark ? '#e5e7eb' : '#374151',
                fontSize: 18,
                textTransform: 'uppercase'
            }]}>
                You may also like
            </Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.relatedScrollContainer}
            >
                {products.map((item) => (
                    <RelatedProductCard
                        key={item.id}
                        product={item}
                        isDark={isDark}
                        onPress={() => console.log('Product pressed:', item.name)}
                    />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 12,
    },
    relatedScrollContainer: {
        paddingRight: 20,
    },
});

export default RelatedProducts;
