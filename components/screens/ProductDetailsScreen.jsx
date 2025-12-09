import { useColorScheme } from "@/hooks/use-color-scheme";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import BottomBar from "../Product/BottomBar";
import ProductCarousel from "../Product/ProductCarousel";
import ProductDetails from "../Product/ProductDetails";
import { ProductCard } from "../ProductCard"; // Import the ProductCard component

const ProductDetailsScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState("500g");

    const product = {
        name: "Fresh Organic Tomatoes",
        category: "Vegetables",
        price: 49,
        originalPrice: 69,
        rating: 4.5,
        reviews: 234,
        deliveryTime: "10 mins",
        inStock: true,
        images: [
            "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1683008952458-dc02ac67f382?w=800&h=800&fit=crop",
        ],
        description:
            "Farm-fresh organic tomatoes, handpicked daily. Rich in vitamins and perfect for salads, cooking, or snacking.",
        variants: ["250g", "500g", "1kg"],
        benefits: [
            "100% Organic",
            "Farm Fresh",
            "No Pesticides",
            "High in Lycopene",
        ],
    };

    const relatedProducts = [
        {
            id: 1,
            name: "Red Onions",
            category: "Vegetables",
            price: 35,
            originalPrice: 45,
            rating: 4.3,
            reviews: 156,
            deliveryTime: "15 mins",
            stock: 8,
            discount: "22% OFF",
            image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop",
        },
        {
            id: 2,
            name: "Green Capsicum",
            category: "Vegetables",
            price: 45,
            originalPrice: 55,
            rating: 4.6,
            reviews: 89,
            deliveryTime: "10 mins",
            stock: 15,
            isNew: true,
            image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop",
        },
        {
            id: 3,
            name: "Fresh Cucumber",
            category: "Vegetables",
            price: 30,
            originalPrice: 40,
            rating: 4.2,
            reviews: 203,
            deliveryTime: "12 mins",
            stock: 20,
            discount: "25% OFF",
            image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400&h=400&fit=crop",
        },
        {
            id: 4,
            name: "Organic Carrots",
            category: "Vegetables",
            price: 40,
            originalPrice: 50,
            rating: 4.7,
            reviews: 178,
            deliveryTime: "8 mins",
            stock: 12,
            isNew: true,
            image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
        },
    ];

    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    const handleAddToCart = () => {
        // TODO: integrate with cart system
        console.log("Added to cart:", product.name, quantity, selectedVariant);
    };

    const handleRelatedProductAddToCart = (product: any) => {
        // TODO: integrate with cart system for related products
        console.log("Added related product to cart:", product.name);
    };

    return (
        <View style={{ paddingTop: 5 }}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <ProductCarousel
                    images={product.images}
                    deliveryTime={product.deliveryTime}
                    discount={discount}
                    isFavorite={isFavorite}
                    onFavoritePress={() => setIsFavorite(!isFavorite)}
                    isDark={isDark}
                />
                <View style={{ paddingHorizontal: 15 }}>
                    <ProductDetails
                        product={product}
                        selectedVariant={selectedVariant}
                        onVariantSelect={setSelectedVariant}
                        isDark={isDark}
                    />

                    {/* You May Also Like Section with ProductCard */}
                    <View style={styles.relatedSection}>
                        <Text style={[
                            styles.sectionTitle,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            You May Also Like
                        </Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.relatedProductsContainer}
                        >
                            {relatedProducts.map((relatedProduct) => (
                                <View key={relatedProduct.id} style={styles.productCardWrapper}>
                                    <ProductCard
                                        product={relatedProduct}
                                        onAddToCart={handleRelatedProductAddToCart}
                                        cardWidth={190} // Slightly smaller for horizontal scroll
                                    />
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.bottomBar}>
                <BottomBar
                    price={product.price}
                    quantity={quantity}
                    onQuantityChange={setQuantity}
                    onAddToCart={handleAddToCart}
                    isDark={isDark}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    // container: { flex: 1 },
    scrollContent: { paddingBottom: 100 },
    relatedSection: {
        marginTop: 30,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 15,
        marginLeft: 5,
    },
    relatedProductsContainer: {
        paddingHorizontal: 1,
        gap: 2,
    },
    productCardWrapper: {
        marginRight: 12,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'transparent',
    },
});

export default ProductDetailsScreen;
