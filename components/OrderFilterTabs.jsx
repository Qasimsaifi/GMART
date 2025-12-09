import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

// Order Filter Tabs Component
const OrderFilterTabs = ({ activeFilter, onFilterChange, isDark }) => {
    const filters = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterContainer}
            contentContainerStyle={styles.filterContent}
        >
            {filters.map((filter) => (
                <TouchableOpacity
                    key={filter}
                    style={[
                        styles.filterTab,
                        activeFilter === filter && styles.activeFilterTab,
                        activeFilter === filter && { backgroundColor: '#295e42' },
                        activeFilter !== filter && {
                            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                            borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                        }
                    ]}
                    onPress={() => onFilterChange(filter)}
                >
                    <Text style={[
                        styles.filterTabText,
                        activeFilter === filter && styles.activeFilterTabText,
                        activeFilter !== filter && { color: isDark ? '#fff' : '#000' }
                    ]}>
                        {filter}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    // filterContainer: {
    //     borderBottomWidth: 1,
    //     borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    // },
    filterContent: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
    },
    filterTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        height: 35,
        marginRight: 8,
        borderWidth: 1,
    },
    activeFilterTab: {
        backgroundColor: '#295e42',
        borderColor: '#295e42',
    },
    filterTabText: {
        fontSize: 14,
        fontWeight: '600',
    },
    activeFilterTabText: {
        color: '#fff',
    },
});

export default OrderFilterTabs;
