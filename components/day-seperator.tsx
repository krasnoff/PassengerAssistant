import { Text, View } from "react-native";
import { styles } from "../styles/style";

export function DaySeparator({ ts }: { ts: number }) {
  const d = new Date(ts);
  const today = new Date();
  const isToday =
    d.toDateString() === today.toDateString();
  const label = isToday
    ? "Today"
    : d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

  return (
    <View style={styles.separatorWrap} accessible accessibilityLabel={label}>
      <View style={styles.separatorLine} />
      <Text style={styles.separatorText}>{label}</Text>
      <View style={styles.separatorLine} />
    </View>
  );
}