import AngleLeftSvgComponent from "@/components/svgIcons/angle-left";
import AngleRightSvgComponent from "@/components/svgIcons/angle-right";
import { Step } from "@/types/steps";
import { Image } from 'expo-image';
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";

export interface RouteStepComponentProps {
    singleStep: Step[]
}

export const RouteStepComponent = (({ singleStep }: RouteStepComponentProps) => {
    const normalizedUri = (uri: string) => uri.startsWith('//') ? `https:${uri}` : uri;
    const ref = useRef<ICarouselInstance>(null);
    const [carouselWidth, setCarouselWidth] = useState(0);
    const [carouselHeight, setCarouselHeight] = useState(0);
    const [selectedItem, setSelectedItem] = useState(0);

    return (
        <View style={styles.wrapperOuter}>
            <View style={styles.wrapper}>
                {singleStep.map((step, index) => (
                    <Pressable
                        key={index}
                        style={{
                            ...styles.stepItem,
                            ...(index === selectedItem ? styles.stepItemSelected : {}), // Highlight the first step as selected for demo
                        }}
                        onPress={() => { ref.current?.scrollTo({ index, animated: true }); }}
                    >
                        {/* Future step content can go here (icons/text/etc.) */}
                        <View style={styles.stepItemIcons}>
                            <AngleRightSvgComponent style={{ width: 20, height: 20 }} />
                            <Image
                                source={{ uri: normalizedUri(step.transitDetails?.transitLine?.vehicle?.iconUri || '') }}
                                style={{ width: 20, height: 20, marginRight: 5 }}
                            />
                            {step.transitDetails?.transitLine?.iconUri ?
                            <Image
                                source={{ uri: normalizedUri(step.transitDetails?.transitLine?.iconUri || '') }}
                                style={{ width: 20, height: 20 }}
                            />
                            : <Text style={{
                                ...styles.nameShortIcon,
                                backgroundColor: step.transitDetails?.transitLine?.color ? step.transitDetails?.transitLine?.color : '#000000',
                                color: step.transitDetails?.transitLine?.textColor ? step.transitDetails?.transitLine?.textColor : '#FFFFFF',
                            }}>{step.transitDetails?.transitLine?.nameShort }</Text>}
                        </View>
                        
                    </Pressable>
                ))}
            </View>
            <View style={styles.carouselWrapper}>
                <Pressable
                    android_ripple={{ color: 'rgba(0,0,0,0.25)', borderless: false, radius: 36, foreground: true }}
                    style={({ pressed }) => [styles.navButton, pressed && styles.navButtonPressed]}
                    onPress={() => {
                        ref.current?.scrollTo({ count: -1, animated: true });
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Previous"
                >
                    <AngleLeftSvgComponent style={{ width: 15, height: 20 }} />
                </Pressable>
                <View
                    style={{ ...styles.carouselItem }}
                    onLayout={e => {
                        setCarouselWidth(e.nativeEvent.layout.width);
                        setCarouselHeight(e.nativeEvent.layout.height);
                    }}
                >
                    {carouselWidth > 0 && (
                        <Carousel
                            ref={ref}
                            height={carouselHeight}
                            width={carouselWidth}
                            data={singleStep}
                            onSnapToItem={(index) => {
                                // console.log('Progress changed new new:', index);
                                setSelectedItem(index);
                            }}
                            renderItem={({ index }) => (
                                <View
                                    style={{
                                        flex: 1,
                                        justifyContent: "center",
                                        alignItems: "flex-start",
                                    }}
                                >
                                    {/* <Text style={{ textAlign: "center", fontSize: 30 }}>{index}</Text> */}
                                    <Text numberOfLines={1} ellipsizeMode="tail">Route: {singleStep[index].transitDetails?.transitLine?.name}</Text>
                                    <Text numberOfLines={1} ellipsizeMode="tail">Departure: {singleStep[index].transitDetails?.stopDetails?.departureStop?.name} at {singleStep[index].transitDetails?.localizedValues?.departureTime?.time.text}</Text>
                                    <Text numberOfLines={1} ellipsizeMode="tail">Arrival: {singleStep[index].transitDetails?.stopDetails?.arrivalStop?.name} at {singleStep[index].transitDetails?.localizedValues?.arrivalTime?.time.text}</Text>
                                    <Text numberOfLines={1} ellipsizeMode="tail">Type: {singleStep[index].transitDetails?.transitLine?.vehicle?.name?.text}</Text>
                                 </View>
                            )}
                        />
                    )}
                </View>
                <Pressable
                    android_ripple={{ color: 'rgba(0,0,0,0.25)', borderless: false, radius: 36, foreground: true }}
                    style={({ pressed }) => [styles.navButton, pressed && styles.navButtonPressed]}
                    onPress={() => {
                        ref.current?.scrollTo({ count: 1, animated: true });
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Next"
                >
                    <AngleRightSvgComponent style={{ width: 15, height: 20 }} />
                </Pressable>
            </View>
        </View>
    );
});

export const styles = StyleSheet.create({
    wrapperOuter: {
        width: '100%',
    },
    wrapper: {
        width: '100%',
        padding: 10,
        paddingBottom: 0,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 0
    },
    stepItem: {
        marginRight: 10,
        // Provide a minimum size placeholder so horizontal layout is visible while empty
        minHeight: 20,
        minWidth: 20,
        borderColor: '#FFFFFF',
        borderWidth: 1,
        padding: 5,
        borderRadius: 5,
    },
    stepItemSelected: {
        borderColor: '#000000',
        borderWidth: 1,
    },
    stepItemIcons: {
        flexDirection: 'row'
    },
    iconPressable: {
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 4,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',        
    },
    iconPressablePressed: {
        backgroundColor: '#F0F0F0',
    },
    nameShortIcon: {
        fontFamily: 'Roboto',
        borderRadius: 5,
        paddingHorizontal: 4,
        fontSize: 12,
        fontWeight: 'bold',
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    carouselWrapper: {
        flexDirection: 'row', 
        alignItems: 'center', 
        width: '100%',
        backgroundColor: '#FFFFFF',
        height: 100,
    },
    navButton: {
        padding: 12,
        borderRadius: 28,
        overflow: 'hidden', // needed for ripple clipping on Android
        backgroundColor: '#FFFFFF',        
    },
    navButtonPressed: {
        backgroundColor: '#E8E8E8',
    },
    carouselItem: {
        backgroundColor: '#FFFFFF',
        flex: 1,
        width: '100%',
        minHeight: 80,
        maxHeight: 80,
        alignItems: 'center',
        borderWidth: 0,
    },
});