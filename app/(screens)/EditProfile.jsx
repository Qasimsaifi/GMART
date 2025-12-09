import { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';

const EditProfileScreen = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const [profile, setProfile] = useState({
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+91 98765 43210",
        profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    });

    const [tempProfile, setTempProfile] = useState({ ...profile });

    const handleSave = () => {
        setProfile(tempProfile);
        // In real app, you would save to backend here
        alert('Profile updated successfully!');
    };

    const handleInputChange = (field, value) => {
        setTempProfile(prev => ({
            ...prev,
            [field]: value
        }));
    };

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
                {/* Profile Picture */}
                <View style={styles.profilePictureSection}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: tempProfile.profileImage }}
                            style={styles.avatar}
                        />
                        <TouchableOpacity style={[
                            styles.changePhotoButton,
                            {
                                backgroundColor: isDark
                                    ? "rgba(41, 94, 66, 0.8)"
                                    : "#295e42",
                            }
                        ]}>
                            <Text style={styles.changePhotoText}>Change Photo</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Profile Form */}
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
                    <View style={styles.inputGroup}>
                        <Text style={[
                            styles.label,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Full Name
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
                            value={tempProfile.name}
                            onChangeText={(text) => handleInputChange('name', text)}
                            placeholderTextColor={isDark ? '#888' : '#999'}
                        />
                    </View>

                    {/* Email Address */}
                    <View style={styles.inputGroup}>
                        <Text style={[
                            styles.label,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Email Address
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
                            value={tempProfile.email}
                            onChangeText={(text) => handleInputChange('email', text)}
                            placeholderTextColor={isDark ? '#888' : '#999'}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Phone Number */}
                    <View style={styles.inputGroup}>
                        <Text style={[
                            styles.label,
                            { color: isDark ? '#ccc' : '#666' }
                        ]}>
                            Phone Number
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
                            value={tempProfile.phone}
                            onChangeText={(text) => handleInputChange('phone', text)}
                            placeholderTextColor={isDark ? '#888' : '#999'}
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>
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
                    onPress={handleSave}
                >
                    <Text style={styles.saveButtonText}>
                        Save Changes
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
        paddingTop: 40,
    },
    profilePictureSection: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarContainer: {
        alignItems: 'center',
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#295e42',
        marginBottom: 16,
    },
    changePhotoButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    changePhotoText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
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

export default EditProfileScreen;
