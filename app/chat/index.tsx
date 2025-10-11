import { TypingIndicator } from "@/components/atoms/typing-indicator/typing-indicator";
import { BubblesArray } from "@/components/molecules/bubbles-array/bubbles-array";
import { ChatBox } from "@/components/molecules/chat-box/chat-box";
import { useHeaderHeight } from "@react-navigation/elements";
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from "react";
import { Alert, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
// Use SafeAreaView from react-native-safe-area-context (RN SafeAreaView is deprecated)
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import useMessages from "./use-messages";

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const colorScheme = useColorScheme();
    
  const { loading, messages, setInput, sendMessage, bubblesRef, error } = useMessages();
  const [modalVisible, setModalVisible] = useState(false);
  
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

  // error handling
  useEffect(() => {
    if (error) {
      console.log("Error in ChatScreen:", error);
      setModalVisible(true);
    }
  }, [error]);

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
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>There has been an error in the server.</Text>
            <Text style={styles.modalTextBottom}>Please try again later.</Text>
            <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}>
              <Text style={styles.textStyle}>Hide Modal</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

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
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 0,
    textAlign: 'center',
  },
  modalTextBottom: {
    marginBottom: 15,
    textAlign: 'center',
  },
});