import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import ProductsScreen from '../../components/screens/ProductsScreen';
import { supabase } from '../../lib/supabase';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // ✅ Fetch products with category join (if relationship exists)
                const { data, error } = await supabase
                    .from('products')
                    .select(`
                        *,
                        categories (
                            id,
                            name
                        )
                    `);

                if (error) {
                    console.warn('⚠️ Could not join categories:', error.message);

                    // fallback: fetch both separately
                    const { data: productsData } = await supabase.from('products').select('*');
                    const { data: categoriesData } = await supabase.from('categories').select('id, name');

                    const merged = productsData.map(p => ({
                        ...p,
                        category: categoriesData.find(c => c.id === p.category_id)?.name || 'Miscellaneous',
                    }));

                    setProducts(merged);
                    return;
                }

                // ✅ Normalize merged data
                const normalized = data.map(p => ({
                    id: p.id,
                    name: p.name,
                    image: p.images,
                    price: p.price,
                    originalPrice: p.original_price,
                    discount: p.discount_label,
                    rating: p.rating,
                    reviews: p.reviews_count,
                    category: p.categories?.name || 'Miscellaneous',
                    stock: p.stock,
                    deliveryTime: p.delivery_time,
                    isNew: p.is_new,
                }));

                setProducts(normalized);
            } catch (err) {
                console.error('💥 Error fetching products:', err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#295e42" />
                <Text style={{ marginTop: 10, color: '#555' }}>Loading products...</Text>
            </View>
        );
    }

    if (!products.length) {
        return (
            <View style={styles.loaderContainer}>
                <Text style={{ color: '#000' }}>No products available.</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <ProductsScreen products={products} />
        </View>
    );
};

export default Products;

const styles = StyleSheet.create({
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
