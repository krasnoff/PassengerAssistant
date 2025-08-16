import { isRTL } from '@/types/is-rtl';
import { Message } from '@/types/message';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export interface SingleBubbleProps {
    message: Message;
    isMe: boolean;
    isFirstAfterOther?: boolean;
}

export const SingleBubble: React.FC<SingleBubbleProps> = ({ message, isMe, isFirstAfterOther }: SingleBubbleProps) => {
    const alignStyle = isMe ? styles.meRow : styles.themRow;
    const bubbleStyle = isMe ? styles.meBubble : styles.themBubble;
    const corner = isMe ? styles.meCorner : styles.themCorner;

    const ts = new Date(message.createdAt);
    const timeLabel = ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    return (
        <View style={[styles.row, alignStyle]}>
            {/* {!isMe && isFirstAfterOther && (
                <View style={styles.avatar} accessible accessibilityLabel="Assistant avatar">
                    <Ionicons name="chatbubble-ellipses" size={16} color="#4b5563" />
                </View>
            )} */}

            <View 
                style={[styles.bubble, bubbleStyle, corner]} 
                accessibilityRole="text"
                accessible={true}
                accessibilityLabel={(isMe ? 'Me: ' : 'Them: ') + message.text + ' time: ' + timeLabel}
            >
                <Text importantForAccessibility="no-hide-descendants" selectable style={[styles.messageText, isMe && styles.messageTextColorWhite]}>
                    {message.text}
                </Text>

                <View style={styles.metaRow}>
                    {message.pending && <ActivityIndicator size="small" />}
                    {message.error && <Text style={styles.errorText}>• {message.error}</Text>}
                    <Text style={[styles.timeText, isMe && styles.messageTextColorWhite]}>{timeLabel}</Text>
                </View>
            </View>

            {/* {isMe && isFirstAfterOther && (
                <View style={styles.avatar} accessible accessibilityLabel="Assistant avatar">
                    <Ionicons name="chatbubble-ellipses" size={16} color="#4b5563" />
                </View>
            )} */}
        </View>
    );
};

export const styles = StyleSheet.create({
    meRow: { justifyContent: "flex-end" },
    themRow: { justifyContent: "flex-start" },
    meBubble: {
        backgroundColor: "#1565C0", // WhatsApp outgoing green (dark)
        marginLeft: 40,
        marginRight: 4,
        color: "#FFFFFF", // Text color for outgoing messages
    },
    themBubble: {
        backgroundColor: "#FFFFFF", // WhatsApp incoming gray (dark)
        marginRight: 40,
        marginLeft: 4,
        color: "#2C2D3A", // Text color for incoming messages
    },
    meCorner: { borderBottomRightRadius: 0 },
    themCorner: { borderBottomLeftRadius: 0 },
    row: {
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "flex-end",
        marginVertical: 2,
        width: "80%",
    },
    avatar: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: "#e5e7eb",
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 6,
    },
    bubble: {
        maxWidth: "100%",
        paddingHorizontal: 10,
        paddingTop: 8,
        paddingBottom: 6,
        borderRadius: 16,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 22, 
        
    },
    messageTextColorWhite: {
        color: "#FFFFFF",
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: 4,
    },
    errorText: {
        color: "#ef4444",
        fontSize: 12,
    },
    timeText: {
        color: "#D0D1DB",
        fontSize: 11,
        marginLeft: "auto",
    },
});