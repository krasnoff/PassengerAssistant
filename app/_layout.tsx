import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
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
  );
}
