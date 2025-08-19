
import Constants from "expo-constants";
import { Stack } from "expo-router";
import { Platform, StatusBar as RNStatusBar, View } from "react-native";

const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 44 : RNStatusBar.currentHeight || Constants.statusBarHeight || 24;
const STATUSBAR_BG = '#ffffff';

export default function RootLayout() {
  return (
    <>
      <View style={{ height: STATUSBAR_HEIGHT, backgroundColor: STATUSBAR_BG, width: '100%' }} />
      <Stack screenOptions={{
          headerStyle: {
            backgroundColor: STATUSBAR_BG,
          },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 24,
          }
      }}>
        <Stack.Screen name="chat-screen" options={{ title: 'Home', headerShown: false }} />
        <Stack.Screen name="storybook" options={{ title: 'storybook', headerShown: false }} />
      </Stack>
    </>
  );
}
