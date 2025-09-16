import SendSvgComponent from "@/components/svgIcons/send";
import { Pressable, StyleSheet } from "react-native";

export interface SendButtonProps {
    canSend: boolean;
    sendMessage: () => void;
}

export const SendButton = (({ canSend, sendMessage }: SendButtonProps) => {
    return (
        <Pressable
            key={canSend ? 'enabled' : 'disabled'}
            style={({ pressed }) => [
                styles.sendBtn,
                !canSend && styles.sendBtnDisabled,
                pressed && canSend && styles.sendBtnPressed,
            ]}
            onPress={sendMessage}
            disabled={!canSend}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !canSend }}
            android_ripple={canSend ? {
                color: "rgba(255,255,255,0.25)",
                radius: 24,
            } : null}
        >
              
              <SendSvgComponent />
        </Pressable>
    );
});

export const styles = StyleSheet.create({
    sendBtn: {
        backgroundColor: "#40C4FF",
        width: 42,
        height: 42,
        borderRadius: 22,
        shadowColor: 'rgba(13, 10, 44, 0.06)',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 12,
        elevation: 4, // Android shadow
        justifyContent: "center", // Center vertically
        alignItems: "center",     // Center horizontally
    },
    sendBtnPressed: {
        backgroundColor: "#00B0FF",
    },
    sendBtnDisabled: {
        backgroundColor: "#cbd5e1",
    },
});