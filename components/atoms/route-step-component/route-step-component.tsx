import AngleRightSvgComponent from "@/components/svgIcons/angle-right";
import { Step } from "@/types/steps";
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from "react-native";

export interface RouteStepComponentProps {
    singleStep: Step[]
}

export const RouteStepComponent = (({ singleStep }: RouteStepComponentProps) => {
    const normalizedUri = (uri: string) => uri.startsWith('//') ? `https:${uri}` : uri;
    const nameShortIcon = styles.nameShortIcon;
    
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
    }
});