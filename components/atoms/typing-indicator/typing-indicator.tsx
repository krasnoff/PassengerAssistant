import { Animated, StyleSheet, useColorScheme, View } from "react-native";
import { useBlink } from "../../../hooks/use-blink";

export function TypingIndicator() {
  const dot1 = useBlink();
  const dot2 = useBlink(150);
  const dot3 = useBlink(300);
  const colorScheme = useColorScheme();

  return (
    <View style={[styles.typingWrap, colorScheme === 'dark' ? styles.typingWrapDark : null]} accessibilityRole="text" accessibilityLabel="Assistant is typing">
      <Animated.View style={[styles.dot, { opacity: dot1 }, colorScheme === 'dark' ? styles.dotDark : null]} />
      <Animated.View style={[styles.dot, { opacity: dot2 }, colorScheme === 'dark' ? styles.dotDark : null]} />
      <Animated.View style={[styles.dot, { opacity: dot3 }, colorScheme === 'dark' ? styles.dotDark : null]} />
    </View>
  );
}

const styles = StyleSheet.create({
  typingWrap: {
    flexDirection: "row",
    alignSelf: "flex-start",
    backgroundColor: "#202c33",
    marginLeft: 12,
    padding: 8,
    borderRadius: 16,
    gap: 6,
  },
  typingWrapDark: {
    backgroundColor: "#FEFEFE",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#cfd8dc",
  },
  dotDark: {
    backgroundColor: "#606770",
  },
});