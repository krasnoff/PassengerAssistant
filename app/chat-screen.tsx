import { TypingIndicator } from "@/components/atoms/typing-indicator/typing-indicator";
import { BubblesArray, BubblesArrayHandle } from "@/components/molecules/bubbles-array/bubbles-array";
import { ChatBox } from "@/components/molecules/chat-box/chat-box";
import { Message } from "@/types/message";
import { fakeAiCall } from "@/utils/fake-ai-call";
import { useHeaderHeight } from "@react-navigation/elements";
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight(); 
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const colorScheme = useColorScheme();

    useEffect(() => {
      const showSub = Keyboard.addListener("keyboardDidShow", () => {
        setKeyboardOpen(true);
      });
      const hideSub = Keyboard.addListener("keyboardDidHide", () => {
        setKeyboardOpen(false);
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
  const [isTyping, setIsTyping] = useState(false);
  const bubblesRef = useRef<BubblesArrayHandle>(null);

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
  setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);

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
        setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);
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

  return (
    <SafeAreaView style={{
        backgroundColor: colorScheme === 'dark' ? "black" : "white", 
        flex: 1, 
        paddingTop: 0,
        paddingBottom: insets.bottom,
        alignItems: "baseline",
        borderWidth: 0,
      }}>
      {/* Solid background behind StatusBar for edge-to-edge */}
      
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
      >
        <StatusBar
          style={colorScheme === 'dark' ? 'light' : 'dark'}
        />
        <View style={[styles.wrapper, colorScheme === 'dark' ? styles.wrapperDark : null]}>
          <View style={[styles.bubblesContainer]}>
            <BubblesArray ref={bubblesRef} messages={messages} />
            {isTyping && <TypingIndicator />}
          </View>
          <View style={[styles.chatBoxContainer, colorScheme === 'dark' ? styles.chatBoxContainerDark : null, {paddingBottom: keyboardOpen ? insets.top + 10 : 0}]}>
            <ChatBox submitMessageHandler={sendMessage} textChangeHandler={setInput} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1, 
    flexDirection: 'column', 
    justifyContent: 'flex-end', 
    backgroundColor: '#F0F0F3',
    marginRight: 5,
    marginLeft: 5,
  },
  wrapperDark: {
    backgroundColor: '#2C2D3A'
  },
  chatBoxContainer: {
    alignItems: "center",
    backgroundColor: '#FFFFFF',
    paddingTop: 15,
    paddingBottom: 15,
  },
  chatBoxContainerDark: {
    backgroundColor: '#000000'
  },
  bubblesContainer: {
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingTop: 12
  }
});