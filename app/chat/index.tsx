import { TypingIndicator } from "@/components/atoms/typing-indicator/typing-indicator";
import { BubblesArray } from "@/components/molecules/bubbles-array/bubbles-array";
import { ChatBox } from "@/components/molecules/chat-box/chat-box";
import { useHeaderHeight } from "@react-navigation/elements";
import { useIsFocused } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, useColorScheme, View } from "react-native";
// Use SafeAreaView from react-native-safe-area-context (RN SafeAreaView is deprecated)
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import useMessages from "./use-messages";

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const colorScheme = useColorScheme();
  const isFocused = useIsFocused();
  
  const { loading, messages, setInput, sendMessage, bubblesRef, runChecks } = useMessages();
  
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