
import Constants from "expo-constants";
import { Stack } from "expo-router";
import * as Updates from 'expo-updates';
import { useEffect } from "react";
import { I18nManager, Platform, StatusBar as RNStatusBar, useColorScheme, View } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';

const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 44 : RNStatusBar.currentHeight || Constants.statusBarHeight || 24;
const STATUSBAR_BG = '#ffffff';
const STATUSBAR_BG_DARK = '#000000';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    // Force LTR layout
    (async () => {
      if (I18nManager.isRTL) {
        I18nManager.allowRTL(false);
        I18nManager.forceRTL(false);
        await Updates.reloadAsync(); // reload to apply changes if needed
      }
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <View style={{ height: STATUSBAR_HEIGHT, backgroundColor: colorScheme === 'dark' ? STATUSBAR_BG_DARK : STATUSBAR_BG, width: '100%' }} />
      <Stack screenOptions={{
          headerStyle: {
            backgroundColor: colorScheme === 'dark' ? STATUSBAR_BG_DARK : STATUSBAR_BG,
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
    </SafeAreaProvider>
  );
}
