import { Animated, View } from "react-native";
import { useBlink } from "../hooks/use-blink";
import { styles } from "../styles/style";

export function TypingIndicator() {
  const dot1 = useBlink();
  const dot2 = useBlink(150);
  const dot3 = useBlink(300);

  return (
    <View style={styles.typingWrap} accessibilityRole="text" accessibilityLabel="Assistant is typing">
      <Animated.View style={[styles.dot, { opacity: dot1 }]} />
      <Animated.View style={[styles.dot, { opacity: dot2 }]} />
      <Animated.View style={[styles.dot, { opacity: dot3 }]} />
    </View>
  );
}