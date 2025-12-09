import { Text, TouchableOpacity, useColorScheme } from 'react-native';

const FilterChip = ({
    label,
    isSelected = false,
    onPress = () => { },
    style = {},
}) => {
    const colorScheme = useColorScheme();

    const backgroundColor = isSelected
        ? (colorScheme === 'dark' ? '#295e42' : '#295e42')
        : (colorScheme === 'dark'
            ? 'rgba(18, 18, 18, 0.95)'
            : 'rgba(255, 248, 240, 0.95)');

    const textColor = isSelected
        ? '#FFFFFF'
        : (colorScheme === 'dark' ? '#EAEAEA' : '#333333');

    const borderColor = colorScheme === 'dark'
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(0, 0, 0, 0.05)';

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                {
                    backgroundColor,
                    borderWidth: 1,
                    borderColor,
                    paddingVertical: 6,
                    paddingHorizontal: 14,
                    borderRadius: 20,
                    marginRight: 8,
                    marginBottom: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 3,
                    shadowOffset: { width: 0, height: 1 },
                },
                style,
            ]}
        >
            <Text
                style={{
                    color: textColor,
                    fontWeight: isSelected ? '600' : '500',
                    fontSize: 14,
                }}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};

export default FilterChip;
