import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CategoryCard = ({
    image,
    heading,
    onPress,
    backgroundColor = '#fff',
    headingColor = '#000',
}) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.circleContainer, {
                backgroundColor,
                borderColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.08)"
            }]}>
                <Image
                    source={{ uri: image }}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>

            <Text style={[styles.heading, { color: headingColor }]} numberOfLines={2}>
                {heading}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '48%',
        alignItems: 'center',
        marginBottom: 20,
    },
    circleContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        overflow: 'hidden',
        marginBottom: 10,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        borderWidth: 1,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    heading: {
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
        lineHeight: 18,
        paddingHorizontal: 4,
    },
});

export default CategoryCard;
