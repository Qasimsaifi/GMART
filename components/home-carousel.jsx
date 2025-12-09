import { useRef } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel from "react-native-reanimated-carousel";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const HomeCarousel = () => {
    const ref = useRef(null);
    const progress = useSharedValue(0);

    const data = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1498579397066-22750a3cb424?w=400&h=300&fit=crop",
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=400&h=300&fit=crop",

        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=400&h=300&fit=crop",

        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1543773495-2cd9248a5bda?w=400&h=300&fit=crop",

        },
    ];

    const onPressPagination = (index) => {
        ref.current?.scrollTo({
            count: index - progress.value,
            animated: true,
        });
    };

    const renderItem = ({ item, index }) => (
        <View style={styles.slide}>
            <Image source={{ uri: item.image }} style={styles.image} />

        </View>
    );

    return (
        <View style={styles.container}>

            <Carousel
                ref={ref}
                width={SCREEN_WIDTH}
                height={230}
                data={data}
                onProgressChange={progress}
                renderItem={renderItem}
                loop
                autoPlay
                autoPlayInterval={2000}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.9,
                    parallaxScrollingOffset: 60,
                }}
                style={styles.carousel}
            />

            {/* <Pagination.Basic
        progress={progress}
        data={data}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
        containerStyle={styles.pagination}
        onPress={onPressPagination}
      /> */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: "#1a1a1a",
        paddingTop: 10,
    },
    header: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#fff",
        marginHorizontal: 20,
        marginBottom: 20,
    },
    carousel: {
        width: SCREEN_WIDTH,
        justifyContent: "center",
        alignItems: "center",
    },
    slide: {
        flex: 1,
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: "#2a2a2a",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    overlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        color: "#fff",
    },
    pagination: {
        gap: 8,
        marginTop: 20,
    },
    dot: {
        backgroundColor: "rgba(255,255,255,0.3)",
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    activeDot: {
        backgroundColor: "#fff",
        width: 24,
        height: 8,
        borderRadius: 4,
    },
});

export default HomeCarousel;
