import { StyleSheet, Text, useColorScheme, View } from "react-native";

export function DaySeparator({ ts }: { ts: number }) {
  const colorScheme = useColorScheme();
  const d = new Date(ts);
  const today = new Date();
  const isToday =
    d.toDateString() === today.toDateString();
  const label = isToday
    ? "Today"
    : d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

  return (
    <View style={styles.separatorWrap} accessible accessibilityLabel={label}>
      <View style={[styles.separatorLine, colorScheme === 'dark' ? { backgroundColor: '#FFFFFF' } : { backgroundColor: '#2a3942' }]} />
      <Text style={[styles.separatorText, colorScheme === 'dark' ? { color: '#000000' } : { color: '#FFFFFF' }]}>{label}</Text>
      <View style={[styles.separatorLine, colorScheme === 'dark' ? { backgroundColor: '#FFFFFF' } : { backgroundColor: '#2a3942' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  separatorWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    gap: 8,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#2a3942",
  },
  separatorText: {
    color: "#FFFFFF",
    fontSize: 12,
    backgroundColor: "#0b141a",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    overflow: "hidden",
  },
});