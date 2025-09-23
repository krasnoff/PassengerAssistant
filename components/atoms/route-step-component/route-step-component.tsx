import AngleRightSvgComponent from "@/components/svgIcons/angle-right";
import { Step } from "@/types/steps";
import { Image } from 'expo-image';
import { useRef } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
    ICarouselInstance,
    Pagination,
} from "react-native-reanimated-carousel";

export interface RouteStepComponentProps {
    singleStep: Step[]
}

const data = [...new Array(6).keys()];
const width = Dimensions.get("window").width;

export const RouteStepComponent = (({ singleStep }: RouteStepComponentProps) => {
    const normalizedUri = (uri: string) => uri.startsWith('//') ? `https:${uri}` : uri;
    const ref = useRef<ICarouselInstance>(null);
    const progress = useSharedValue<number>(0);

    const onPressPagination = (index: number) => {
        ref.current?.scrollTo({
            /**
             * Calculate the difference between the current index and the target index
             * to ensure that the carousel scrolls to the nearest index
             */
            count: index - progress.value,
            animated: true,
        });
    };
    
    return (
        <View style={styles.wrapperOuter}>
            <View style={styles.wrapper}>
                {singleStep.map((step, index) => (
                    <View
                        key={index}
                        style={styles.stepItem}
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
                        
                    </View>
                ))}
            </View>
            <View style={styles.carouselItem}>
                <Carousel
                    ref={ref}
                    height={50}
                    width={300}
                    data={data}
                    onProgressChange={progress}
                    renderItem={({ index }) => (
                    <View
                        style={{
                        flex: 1,
                        borderWidth: 1,
                        justifyContent: "center",
                        }}
                    >
                        <Text style={{ textAlign: "center", fontSize: 30 }}>{index}</Text>
                    </View>
                    )}
                />
            
                <Pagination.Basic
                    progress={progress}
                    data={data}
                    dotStyle={{ backgroundColor: "rgba(0,0,0,0.2)", borderRadius: 50 }}
                    containerStyle={{ gap: 5, marginTop: 10 }}
                    onPress={onPressPagination}
                />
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
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
    },
    stepItem: {
        marginRight: 10,
        // Provide a minimum size placeholder so horizontal layout is visible while empty
        minHeight: 20,
        minWidth: 20,
    },
    stepItemIcons: {
        flexDirection: 'row'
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
    carouselItem: {
        backgroundColor: '#FFFFFF',
        height: 90,
        paddingTop:10,
        width: '100%',
        alignItems: 'center',
    },
});