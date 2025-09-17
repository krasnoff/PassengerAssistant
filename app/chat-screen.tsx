import { TypingIndicator } from "@/components/atoms/typing-indicator/typing-indicator";
import { BubblesArray, BubblesArrayHandle } from "@/components/molecules/bubbles-array/bubbles-array";
import { ChatBox } from "@/components/molecules/chat-box/chat-box";
import { Methods } from "@/enums/methods.enum";
import useFetchData from "@/hooks/use-fetch-data";
import { LocationCoord } from "@/types/location";
import { Message } from "@/types/message";
import { getVerifiedLocation } from "@/utils/verifyLocationTime";
import { useHeaderHeight } from "@react-navigation/elements";
import { useIsFocused } from '@react-navigation/native';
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
  const isFocused = useIsFocused();
  const [location, setLocation] = useState<LocationCoord | null>(null);
  const [currentTime, setCurrentTime] = useState<string | null>(null);
  
  // on load lifecycle
  // check location and time
  // keyboard listeners (mount only)
  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => setKeyboardOpen(true));
    const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardOpen(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  // run checks every 10s while screen is focused/displayed
  useEffect(() => {
    if (!isFocused) return; // only when this screen is actually visible
    // run immediately
    runChecks();
    const id = setInterval(runChecks, 10_000);
    return () => clearInterval(id);
  }, [isFocused]);

  // Seed with a couple of messages
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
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
      messages[0].pending = false; // mark as sent
      fetchData({ 
        args: {
          coordinates: location,
          currentTime: currentTime
        },
        messages: messages.map(element => {
          return { role: element.role, content: element.content }
        })
      });
    }
  }, [messages]);

  // handle incomming messages
  useEffect(() => {
    if (data &&
      data.role !== 'user' &&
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
      setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);
    }
  }, [data]);

  const runChecks = async () => {
    try {
      const loc = await getVerifiedLocation({ requiredAccuracyM: 50, maxAgeMs: 15_000 });
      setLocation({ latLng: { latitude: loc.coords.latitude, longitude: loc.coords.longitude } });
      console.log(
        `Location: lat=${loc.coords.latitude}, lon=${loc.coords.longitude}, ${loc.detail}, verified=${loc.verified}`
      );
    } catch (e: any) {
      console.log(`Location error: ${e?.message ?? String(e)}`);
    }

    // Current UTC time as Date object
    const now = new Date();

    // ISO 8601 UTC string (e.g., "2025-09-17T06:22:15.123Z")
    const utcString = now.toISOString();

    setCurrentTime(utcString);
    console.log(`Device UTC time: ${utcString}`);
  };

  return (
    <SafeAreaView edges={['top']} style={{
      backgroundColor: colorScheme === 'dark' ? "black" : "white",
      flex: 1,
      paddingTop: 0,
      paddingBottom: insets.bottom,
      alignItems: "baseline",
      borderWidth: 0,
    }}>
      {/* Solid background behind StatusBar for edge-to-edge */}

      <StatusBar
        style={colorScheme === 'dark' ? 'light' : 'dark'}
      />
      <KeyboardAvoidingView
        style={{ flex: 1, width: '100%' }}
        behavior={Platform.OS === 'ios' ? 'padding' : (keyboardOpen ? 'height' : undefined)}
        keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
      >

        <View style={[styles.wrapper, colorScheme === 'dark' ? styles.wrapperDark : null]}>
          <View style={[styles.bubblesContainer]}>
            <BubblesArray ref={bubblesRef} messages={messages} />
            {loading && <TypingIndicator />}
          </View>
          {/* Removed extra paddingBottom when keyboard opens (was using insets.top causing large gap). */}
          <View style={[styles.chatBoxContainer, colorScheme === 'dark' ? styles.chatBoxContainerDark : null]}>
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
    width: '100%'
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
    paddingTop: 0
  }
});