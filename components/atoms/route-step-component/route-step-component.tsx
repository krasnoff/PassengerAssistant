import { Step } from "@/types/steps";
import { StyleSheet, Text, View } from "react-native";

export interface RouteStepComponentProps {
    singleStep: Step[]
}

export const RouteStepComponent = (({ singleStep }: RouteStepComponentProps) => {
    return (
        <View style={styles.wrapperOuter}>
            <View style={styles.wrapper}><Text style={styles.text}>component</Text></View>
        </View>
    );
});

export const styles = StyleSheet.create({
    wrapperOuter: {
        width: '100%',
    },
    wrapper: {
        borderColor: "#111111",
        borderWidth: 1,
        borderRadius: 8,
        width: '100%',
        padding: 10,
        backgroundColor: '#FFFFFF',
    },
    text: {
        
    }
});