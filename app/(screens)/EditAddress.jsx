import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

const EditAddressScreen = ({ route }) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    // In real app, you would get the address from route.params
    const [address, setAddress] = useState({
        id: 1,
        name: "John Doe",
        phone: "+91 98765 43210",
        address: "123 Main Street, Apartment 4B",
        city: "Mumbai",
        pincode: "400001",
        type: "home",
        isDefault: true
    });

    const addressTypes = [
        { id: 'home', label: '🏠 Home', icon: '🏠' },
        { id: 'work', label: '💼 Work', icon: '💼' },
        { id: 'other', label: '📦 Other', icon: '📦' }
    ];

    const handleInputChange = (field, value) => {
        setAddress(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleUpdateAddress = () => {
        // Validation
        if (!address.name.trim()) {
            Alert.alert("Error", "Please enter your name");
            return;
        }
        if (!address.phone.trim()) {
            Alert.alert("Error", "Please enter your phone number");
            return;
        }
        if (!address.address.trim()) {
            Alert.alert("Error", "Please enter your address");
            return;
        }
        if (!address.city.trim()) {
            Alert.alert("Error", "Please enter your city");
            return;
        }
        if (!address.pincode.trim()) {
            Alert.alert("Error", "Please enter your pincode");
            return;
        }

        // Update address logic would go here
        console.log("Updating address:", address);
        Alert.alert(
            "✅ Address Updated",
            "Your address has been updated successfully!",
            [{ text: "OK", onPress: () => console.log("Navigate back") }]
        );
    };

    const handleDeleteAddress = () => {
        Alert.alert(
            "🗑️ Delete Address",
            "Are you sure you want to delete this address?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        console.log("Delete address:", address.id);
                        Alert.alert("✅ Success", "Address deleted successfully!");
                        // Navigate back after deletion
                    }
                }
            ]
        );
    };

    const InputField = ({ label, value, onChange, placeholder, keyboardType = "default" }) => (
        <View style={styles.inputGroup}>
            <Text style={[
                styles.label,
                { color: isDark ? '#ccc' : '#666' }
            ]}>
                {label}
            </Text>
            <TextInput
                style={[
                    styles.input,
                    {
                        backgroundColor: isDark
                            ? "rgba(255, 255, 255, 0.05)"
                            : "rgba(0, 0, 0, 0.03)",
                        color: isDark ? '#fff' : '#000',
                        borderColor: isDark
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.1)",
                    }
                ]}
                value={value}
                onChangeText={onChange}
                placeholder={placeholder}
                placeholderTextColor={isDark ? '#888' : '#999'}
                keyboardType={keyboardType}
            />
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
                {/* Header */}
                <View style={styles.header}>
                    <Text style={[
                        styles.title,
                        { color: isDark ? '#fff' : '#000' }
                    ]}>
                        ✏️ Edit Address
                    </Text>
                    <Text style={[
                        styles.subtitle,
                        { color: isDark ? '#888' : '#666' }
                    ]}>
                        Update your delivery address details
                    </Text>
                </View>

                {/* Address Form */}
                <View style={[
                    styles.formCard,
                    {
                        backgroundColor: isDark
                            ? "rgba(18, 18, 18, 0.95)"
                            : "rgba(255, 248, 240, 0.95)",
                        borderColor: isDark
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.05)",
                    }
                ]}>
                    {/* Full Name */}
                    <InputField
                        label="Full Name"
                        value={address.name}
                        onChange={(text) => handleInputChange('name', text)}
                        placeholder="Enter your full name"
                    />

                    {/* Phone Number */}
                    <InputField
                        label="Phone Number"
                        value={address.phone}
                        onChange={(text) => handleInputChange('phone', text)}
                        placeholder="Enter your phone number"
                        keyboardType="phone-pad"
                    />

                    {/* Address */}
                    <InputField
                        label="Address"
                        value={address.address}
                        onChange={(text) => handleInputChange('address', text)}
                        placeholder="House no., Building, Street, Area"
                    />

                    {/* City */}
                    <InputField
                        label="City"
                        value={address.city}
                        onChange={(text) => handleInputChange('city', text)}
                        placeholder="Enter your city"
                    />

                    {/* Pincode */}
                    <InputField
                        label="Pincode"
                        value={address.pincode}
                        onChange={(text) => handleInputChange('pincode', text)}
                        placeholder="Enter pincode"
                        keyboardType="number-pad"
                    />

                    {/* Address Type */}
                    <View style={styles.inputGroup}>
                        <Text style={[
                            styles.label,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Address Type
                        </Text>
                        <View style={styles.typeOptions}>
                            {addressTypes.map((type) => (
                                <TouchableOpacity
                                    key={type.id}
                                    style={[
                                        styles.typeOption,
                                        {
                                            backgroundColor: address.type === type.id
                                                ? (isDark ? 'rgba(41, 94, 66, 0.3)' : 'rgba(41, 94, 66, 0.1)')
                                                : 'transparent',
                                            borderColor: isDark
                                                ? "rgba(255, 255, 255, 0.1)"
                                                : "rgba(0, 0, 0, 0.1)",
                                        }
                                    ]}
                                    onPress={() => handleInputChange('type', type.id)}
                                >
                                    <Text style={[
                                        styles.typeOptionText,
                                        {
                                            color: isDark ? '#fff' : '#000',
                                            fontWeight: address.type === type.id ? '600' : '400'
                                        }
                                    ]}>
                                        {type.icon} {type.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Set as Default */}
                    <View style={styles.defaultOption}>
                        <View style={styles.defaultLeft}>
                            <Text style={[
                                styles.defaultLabel,
                                { color: isDark ? '#fff' : '#000' }
                            ]}>
                                🎯 Set as Default Address
                            </Text>
                            <Text style={[
                                styles.defaultSubtitle,
                                { color: isDark ? '#888' : '#666' }
                            ]}>
                                Use this as your primary delivery address
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={[
                                styles.checkbox,
                                {
                                    backgroundColor: address.isDefault
                                        ? (isDark ? '#4caf50' : '#295e42')
                                        : 'transparent',
                                    borderColor: isDark ? '#4caf50' : '#295e42',
                                }
                            ]}
                            onPress={() => handleInputChange('isDefault', !address.isDefault)}
                        >
                            {address.isDefault && (
                                <Text style={styles.checkmark}>✓</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Delete Button */}
                <TouchableOpacity
                    style={[
                        styles.deleteButton,
                        {
                            backgroundColor: isDark
                                ? "rgba(255, 68, 68, 0.2)"
                                : "rgba(255, 68, 68, 0.1)",
                            borderColor: isDark
                                ? "rgba(255, 68, 68, 0.3)"
                                : "rgba(255, 68, 68, 0.2)",
                        }
                    ]}
                    onPress={handleDeleteAddress}
                >
                    <Text style={styles.deleteButtonText}>
                        🗑️ Delete Address
                    </Text>
                </TouchableOpacity>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Update Button */}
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
                    style={styles.updateButton}
                    onPress={handleUpdateAddress}
                >
                    <Text style={styles.updateButtonText}>
                        Update Address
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
    formCard: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        fontWeight: '500',
    },
    typeOptions: {
        flexDirection: 'row',
        gap: 12,
    },
    typeOption: {
        flex: 1,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: 'center',
    },
    typeOptionText: {
        fontSize: 14,
        fontWeight: '500',
    },
    defaultOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.1)',
    },
    defaultLeft: {
        flex: 1,
    },
    defaultLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    defaultSubtitle: {
        fontSize: 14,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkmark: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    deleteButton: {
        borderRadius: 12,
        borderWidth: 1,
        padding: 16,
        alignItems: 'center',
        marginBottom: 16,
    },
    deleteButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ff4444',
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
    updateButton: {
        backgroundColor: '#295e42',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    updateButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default EditAddressScreen;
