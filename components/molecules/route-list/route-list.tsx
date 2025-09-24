import { Route } from "@/types/routes";
import { Text, View } from "react-native";

export interface RouteListProps {
    routes: Route[]
}

export const RouteList = (({ routes }: RouteListProps) => {
    

    return (
        <View>
            <Text>RouteList works! {routes.length} routes</Text>
        </View>
    );
});

