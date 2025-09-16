import { TypingIndicator } from "@/components/atoms/typing-indicator/typing-indicator";
import { BubblesArray, BubblesArrayHandle } from "@/components/molecules/bubbles-array/bubbles-array";
import { ChatBox } from "@/components/molecules/chat-box/chat-box";
import { Methods } from "@/enums/methods.enum";
import useFetchData from "@/hooks/use-fetch-data";
import { Message } from "@/types/message";
import { useHeaderHeight } from "@react-navigation/elements";
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, useColorScheme, View } from "react-native";
// Use SafeAreaView from react-native-safe-area-context (RN SafeAreaView is deprecated)
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight(); 
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const colorScheme = useColorScheme();
    const { data, error, loading, fetchData } = useFetchData('api/actions', Methods.POST, {});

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
  const [messages, setMessages] = useState<Message[]>([]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bubblesRef = useRef<BubblesArrayHandle>(null);

  const canSend = input.trim().length > 0;

  // initiate sending a message
  const sendMessage = useCallback(async () => {
    if (!canSend) return;

    const text = input.trim();
    setInput("");

    const tempId = `local-${Date.now()}`;
    const userMessage: Message = {
      id: tempId,
      role: "user",
      content: text,
      pending: true,
    };

    setMessages((prev) => [userMessage, ...prev]);
    setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);
  }, [canSend, input]);

  // handle outgoing messages
  useEffect(() => {
    if (
      messages.length > 0 && 
      messages[0].role === 'user' && 
      messages[0].pending === true
    ) {
      setIsTyping(true);
      messages[0].pending = false; // mark as sent
      fetchData({messages: messages});
    }
  }, [messages]);

  // handle incomming messages
  useEffect(() => {
    if (data && 
        data.role === 'assistant' && 
        data.content &&
        messages.length > 0 &&
        messages[0].role === 'user' &&
        messages[0].pending === false
      ) {
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        role: data.role,
        content: data.content,
        pending: false,
      }
      setMessages((prev) => [aiMessage, ...prev]);
      setIsTyping(false);
      setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);
    }
  }, [data]);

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