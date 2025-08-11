import { DaySeparator } from "@/components/day-seperator";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { styles } from "@/styles/style";
import { isRTL } from "@/types/is-rtl";
import { Message } from "@/types/message";
import { fakeAiCall } from "@/utils/fake-ai-call";
import { shouldShowDaySeparator } from "@/utils/should-show-day-seperator";
import { Ionicons } from "@expo/vector-icons";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, Keyboard, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight(); 
    const [keyboardOpen, setKeyboardOpen] = useState(false);

    const router = useRouter();

    useEffect(() => {
      const showSub = Keyboard.addListener("keyboardDidShow", () => setKeyboardOpen(true));
      const hideSub = Keyboard.addListener("keyboardDidHide", () => {
        setKeyboardOpen(false);
        console.log("keyboardOpen:", keyboardOpen, "keyboardVerticalOffset:", keyboardOpen ? insets.bottom : 0, "headerHeight:", headerHeight, "insets:", insets);
      });
      return () => {
        showSub.remove();
        hideSub.remove();
      };
    }, []);

  // Seed with a couple of messages
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m3",
      role: "assistant",
      text: "Hey! I’m your AI. Ask me anything 🤖",
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: "m2",
      role: "user",
      text: "Great—can you help me draft a message?",
      createdAt: Date.now() - 1000 * 60 * 60 * 2 + 30_000,
    },
    {
      id: "m1",
      role: "assistant",
      text: "Sure. What tone are you going for?",
      createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
    },
  ]);

  const [input, setInput] = useState("");
  const [inputHeight, setInputHeight] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef<FlatList<Message>>(null);

  const onContentSizeChange = useCallback((w: number, h: number) => {
    const min = 40;
    const max = 120;
    setInputHeight(Math.max(min, Math.min(h, max)));
  }, []);

  const canSend = input.trim().length > 0;

  const sendMessage = useCallback(async () => {
    if (!canSend) return;

    const text = input.trim();
    setInput("");

    const tempId = `local-${Date.now()}`;
    const userMessage: Message = {
      id: tempId,
      role: "user",
      text,
      createdAt: Date.now(),
      pending: true,
    };

    setMessages((prev) => [userMessage, ...prev]);
    setTimeout(() => listRef.current?.scrollToOffset({ offset: 0, animated: true }), 50);

    try {
      // === Plug your AI call here ===
      // Example: const replyText = await callYourAI(text, history);
      setIsTyping(true);
      const replyText = await fakeAiCall(text); // demo stub
      setIsTyping(false);

      // Mark user message as sent (remove pending), then add AI reply
      setMessages((prev) => {
        const updated = prev.map((m) =>
          m.id === tempId ? { ...m, pending: false } : m
        );
        const aiMessage: Message = {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: replyText,
          createdAt: Date.now(),
        };
        return [aiMessage, ...updated];
      });
    } catch (err: any) {
      setIsTyping(false);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === tempId
            ? { ...m, pending: false, error: err?.message ?? "Failed to send" }
            : m
        )
      );
    }
  }, [canSend, input]);

  const renderItem = useCallback(
    ({ item, index }: { item: Message; index: number }) => {
      const previous = messages[index + 1];
      const showDay = shouldShowDaySeparator(item.createdAt, previous?.createdAt);
      return (
        <View>
          {showDay && <DaySeparator ts={item.createdAt} />}
          <MessageBubble
            message={item}
            isMe={item.role === "user"}
            isFirstAfterOther={previous && previous.role !== item.role}
          />
        </View>
      );
    },
    [messages]
  );

  const keyExtractor = useCallback((m: Message) => m.id, []);

  return (
    <SafeAreaView style={{
        backgroundColor: "#0b141a", 
        flex: 1, 
        paddingBottom: keyboardOpen ? 0 : insets.bottom,
        paddingTop: insets.top,
        alignItems: "baseline"
      }}>
      <KeyboardAvoidingView
        style={{ flex: 1, }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={keyboardOpen ? insets.bottom : -insets.top}
      >
        <View>
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            inverted
            contentContainerStyle={styles.listContent}
            maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
            keyboardShouldPersistTaps="handled"
            removeClippedSubviews
            initialNumToRender={20}
            windowSize={12}
          />

          {isTyping && <TypingIndicator />}

          <View style={[
              styles.inputBar,
              !keyboardOpen && { marginBottom: 0 }, // Only add margin when keyboard is closed
            ]} accessibilityValue={{ text: "form" }}>
            {//Optional: attach button
            <Pressable style={styles.iconBtn} onPress={() => router.push("/storybook")} accessibilityRole="button" accessibilityLabel="Attach file">
              <Ionicons name="add" size={22} />
            </Pressable>
            }
            <View style={[styles.inputWrap, { minHeight: 40, height: Math.max(40, inputHeight) }]}>
              <TextInput
                style={[styles.input, { height: Math.max(40, inputHeight), textAlign: isRTL ? "right" : "left" }]}
                placeholder="Type a message"
                placeholderTextColor="#9aa0a6"
                value={input}
                onChangeText={setInput}
                onContentSizeChange={(e) =>
                  onContentSizeChange(e.nativeEvent.contentSize.width, e.nativeEvent.contentSize.height)
                }
                multiline
                autoCorrect
                autoCapitalize="sentences"
                keyboardAppearance="default"
                returnKeyType="send"
                blurOnSubmit={false}
                onSubmitEditing={() => {
                  // For hardware keyboards; TextInput with multiline ignores returnKey
                  if (Platform.OS === "android") sendMessage();
                }}
                accessibilityLabel="Message input"
              />
            </View>

            <Pressable
              style={[styles.sendBtn, !canSend && styles.sendBtnDisabled]}
              onPress={sendMessage}
              disabled={!canSend}
              accessibilityRole="button"
              accessibilityLabel="Send message"
            >
              <Ionicons name="send" size={18} color={canSend ? "#fff" : "#cbd5e1"} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}