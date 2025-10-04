import { RouteStepComponent } from "@/components/atoms/route-step-component/route-step-component";
import { Legs, Route } from "@/types/routes";
import { StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export interface RouteListProps {
    routes: Route[]
}

export const RouteList = (({ routes }: RouteListProps) => {
    const returnActiveSteps = (legs: Legs) => {
        return legs.steps.filter(el => el.transitDetails);
    }

    return (
        <>
            {routes && routes.length > 0 && (
                <ScrollView style={styles.wrapper}>
                    {routes.map((route, index) => (
                        <View key={index} style={styles.singleStepWrapper}>
                            <RouteStepComponent singleStep={returnActiveSteps(route.legs[0])}></RouteStepComponent>
                        </View>
                    ))}
                </ScrollView>
            )}
        </>
    );
});

export const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        padding: 0,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderColor: '#E0E0E0',
        borderWidth: 1,
        maxHeight: 500,
        overflow: 'hidden',

    },
    singleStepWrapper: {
        borderBottomColor: '#E0E0E0',
        borderBottomWidth: 1,
    }
});

