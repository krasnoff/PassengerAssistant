import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Text, View } from "react-native";
import { styles } from "../styles/style";
import { Message } from "../types/message";

export function MessageBubble({
  message,
  isMe,
  isFirstAfterOther,
}: {
  message: Message;
  isMe: boolean;
  isFirstAfterOther?: boolean;
}) {
  const alignStyle = isMe ? styles.meRow : styles.themRow;
  const bubbleStyle = isMe ? styles.meBubble : styles.themBubble;
  const corner = isMe ? styles.meCorner : styles.themCorner;

  const ts = new Date(message.createdAt);
  const timeLabel = ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <View style={[styles.row, alignStyle]}>
      {!isMe && isFirstAfterOther && (
        <View style={styles.avatar} accessible accessibilityLabel="Assistant avatar">
          <Ionicons name="chatbubble-ellipses" size={16} color="#4b5563" />
        </View>
      )}

      <View style={[styles.bubble, bubbleStyle, corner]} accessibilityRole="text">
        <Text selectable style={styles.messageText}>
          {message.text}
        </Text>

        <View style={styles.metaRow}>
          {message.pending && <ActivityIndicator size="small" />}
          {message.error && <Text style={styles.errorText}>• {message.error}</Text>}
          <Text style={styles.timeText}>{timeLabel}</Text>
        </View>
      </View>

      {isMe && isFirstAfterOther && (
        <View style={styles.avatar} accessible accessibilityLabel="Assistant avatar">
          <Ionicons name="chatbubble-ellipses" size={16} color="#4b5563" />
        </View>
      )}
    </View>
  );
}