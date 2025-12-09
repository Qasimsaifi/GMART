import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

const AddressScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const router = useRouter();
    const [addresses, setAddresses] = useState([
        {
            id: 1,
            name: "John Doe",
            phone: "+91 98765 43210",
            address: "123 Main Street, Apartment 4B",
            city: "Mumbai",
            pincode: "400001",
            type: "Home",
            isDefault: true
        },
        {
            id: 2,
            name: "John Doe",
            phone: "+91 98765 43210",
            address: "456 Office Complex, 2nd Floor",
            city: "Mumbai",
            pincode: "400002",
            type: "Work",
            isDefault: false
        },
        {
            id: 3,
            name: "John Doe",
            phone: "+91 98765 43210",
            address: "789 Shopping Mall, Near Metro Station",
            city: "Mumbai",
            pincode: "400003",
            type: "Other",
            isDefault: false
        }
    ]);

    const handleSetDefault = (addressId) => {
        setAddresses(addresses.map(address => ({
            ...address,
            isDefault: address.id === addressId
        })));
        Alert.alert("✅ Default Address", "Default address updated successfully!");
    };

    const handleEditAddress = (address) => {
        router.push('(screens)/EditAddress')
    };

    const handleDeleteAddress = (address) => {
        Alert.alert(
            "🗑️ Delete Address",
            `Are you sure you want to delete your ${address.type.toLowerCase()} address?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        setAddresses(addresses.filter(a => a.id !== address.id));
                        Alert.alert("✅ Success", "Address deleted successfully!");
                    }
                }
            ]
        );
    };

    const handleAddNewAddress = () => {
        router.push('(screens)/AddAddress')
    };

    const AddressCard = ({ address }) => (
        <View style={[
            styles.addressCard,
            {
                backgroundColor: isDark
                    ? "rgba(18, 18, 18, 0.95)"
                    : "rgba(255, 248, 240, 0.95)",
                borderColor: isDark
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.05)",
            }
        ]}>
            {/* Header with Type and Default Badge */}
            <View style={styles.addressHeader}>
                <View style={styles.typeContainer}>
                    <View style={[
                        styles.typeBadge,
                        { backgroundColor: isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)' }
                    ]}>
                        <Text style={[
                            styles.typeText,
                            { color: isDark ? '#4caf50' : '#295e42' }
                        ]}>
                            {address.type}
                        </Text>
                    </View>
                    {address.isDefault && (
                        <View style={[
                            styles.defaultBadge,
                            { backgroundColor: isDark ? 'rgba(76, 175, 80, 0.2)' : '#e8f5e9' }
                        ]}>
                            <Text style={[
                                styles.defaultText,
                                { color: isDark ? '#4caf50' : '#2e7d32' }
                            ]}>
                                Default
                            </Text>
                        </View>
                    )}
                </View>
            </View>

            {/* Address Details */}
            <View style={styles.addressDetails}>
                <Text style={[
                    styles.nameText,
                    { color: isDark ? '#fff' : '#000' }
                ]}>
                    {address.name}
                </Text>
                <Text style={[
                    styles.addressText,
                    { color: isDark ? '#ccc' : '#666' }
                ]}>
                    {address.address}
                </Text>
                <Text style={[
                    styles.cityText,
                    { color: isDark ? '#ccc' : '#666' }
                ]}>
                    {address.city} - {address.pincode}
                </Text>
                <Text style={[
                    styles.phoneText,
                    { color: isDark ? '#ccc' : '#666' }
                ]}>
                    📞 {address.phone}
                </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
                {!address.isDefault && (
                    <TouchableOpacity
                        style={[
                            styles.defaultButton,
                            {
                                backgroundColor: isDark
                                    ? "rgba(255, 255, 255, 0.1)"
                                    : "rgba(0, 0, 0, 0.05)",
                            }
                        ]}
                        onPress={() => handleSetDefault(address.id)}
                    >
                        <Text style={[
                            styles.defaultButtonText,
                            { color: isDark ? '#fff' : '#000' }
                        ]}>
                            Set as Default
                        </Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={[
                        styles.editButton,
                        {
                            backgroundColor: isDark
                                ? "rgba(255, 255, 255, 0.1)"
                                : "rgba(0, 0, 0, 0.05)",
                        }
                    ]}
                    onPress={() => handleEditAddress(address)}
                >
                    <Text style={[
                        styles.editButtonText,
                        { color: isDark ? '#fff' : '#000' }
                    ]}>
                        Edit
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.deleteButton,
                        {
                            backgroundColor: isDark
                                ? "rgba(255, 68, 68, 0.2)"
                                : "rgba(255, 68, 68, 0.1)",
                        }
                    ]}
                    onPress={() => handleDeleteAddress(address)}
                >
                    <Text style={styles.deleteButtonText}>
                        Delete
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={[
            styles.container,
            {
                backgroundColor: isDark ? "#000" : "#f8f9fa",
            }
        ]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

                {/* Address List */}
                <View style={styles.addressesList}>
                    {addresses.map((address) => (
                        <AddressCard key={address.id} address={address} />
                    ))}
                </View>

                {/* Empty State */}
                {addresses.length === 0 && (
                    <View style={styles.emptyState}>
                        <Text style={[
                            styles.emptyIcon,
                            { color: isDark ? '#444' : '#ccc' }
                        ]}>
                            📍
                        </Text>
                        <Text style={[
                            styles.emptyText,
                            { color: isDark ? '#888' : '#666' }
                        ]}>
                            No addresses saved yet
                        </Text>
                    </View>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Add New Address Button */}
            <View style={[
                styles.bottomBar,
                {
                    backgroundColor: isDark
                        ? "rgba(18, 18, 18, 0.95)"
                        : "rgba(255, 248, 240, 0.95)",
                    borderTopColor: isDark
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 0, 0, 0.05)",
                }
            ]}>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleAddNewAddress}
                >
                    <Text style={styles.addButtonText}>
                        + Add New Address
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 10,
    },
    header: {
        marginBottom: 24,
        paddingHorizontal: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 8,
        letterSpacing: 0.3,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    addressesList: {
        gap: 16,
    },
    addressCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    addressHeader: {
        marginBottom: 16,
    },
    typeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    typeBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    typeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    defaultBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    defaultText: {
        fontSize: 10,
        fontWeight: '700',
    },
    addressDetails: {
        marginBottom: 16,
        gap: 6,
    },
    nameText: {
        fontSize: 16,
        fontWeight: '600',
    },
    addressText: {
        fontSize: 14,
        lineHeight: 20,
    },
    cityText: {
        fontSize: 14,
    },
    phoneText: {
        fontSize: 14,
        marginTop: 4,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    defaultButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    defaultButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
    editButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    editButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
    deleteButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    deleteButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ff4444',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '500',
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopWidth: 1,
        paddingHorizontal: 20,
        paddingVertical: 16,
        paddingBottom: 30,
    },
    addButton: {
        backgroundColor: '#295e42',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default AddressScreen;
