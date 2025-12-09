import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import CategorisedProductsScreen from '../../../components/screens/CategorisedProductsScreen';

const CategoryProducts = () => {
    const { id } = useLocalSearchParams(); // category name passed in route
    return (
        <View style={{ flex: 1 }}>
            <CategorisedProductsScreen category={id} />
        </View>
    );
};

export default CategoryProducts;

const styles = StyleSheet.create({});
