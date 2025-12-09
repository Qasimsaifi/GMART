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

const AddAddressScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const [address, setAddress] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        pincode: "",
        type: "home",
        isDefault: false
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

    const handleSaveAddress = () => {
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

        // Save address logic would go here
        console.log("Saving address:", address);
        Alert.alert(
            "✅ Address Saved",
            "Your new address has been saved successfully!",
            [{ text: "OK", onPress: () => console.log("Navigate back") }]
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

                {/* Quick Tips */}
                <View style={[
                    styles.tipsCard,
                    {
                        backgroundColor: isDark
                            ? "rgba(41, 94, 66, 0.3)"
                            : "#e8f5e9",
                        borderColor: isDark
                            ? "rgba(41, 94, 66, 0.5)"
                            : "rgba(41, 94, 66, 0.15)",
                    }
                ]}>
                    <Text style={[
                        styles.tipsTitle,
                        { color: isDark ? '#4caf50' : '#2e7d32' }
                    ]}>
                        💡 Delivery Tips
                    </Text>
                    <Text style={[
                        styles.tipsText,
                        { color: isDark ? '#aaa' : '#666' }
                    ]}>
                        • Ensure your address is accurate for faster delivery{'\n'}
                        • Include landmarks for easy location{'\n'}
                        • Keep your phone available for delivery calls
                    </Text>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Save Button */}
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
                    style={styles.saveButton}
                    onPress={handleSaveAddress}
                >
                    <Text style={styles.saveButtonText}>
                        Save Address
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
    tipsCard: {
        borderRadius: 16,
        borderWidth: 1.5,
        padding: 20,
    },
    tipsTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 12,
    },
    tipsText: {
        fontSize: 14,
        lineHeight: 20,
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
    saveButton: {
        backgroundColor: '#295e42',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default AddAddressScreen;
