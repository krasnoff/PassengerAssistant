import { InputPrompt } from '@/components/atoms/inputPrompt/inputPrompt';
import { SendButton } from '@/components/atoms/sendButton/sendButton';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export interface ChatBoxProps {
    submitMessageHandler: (str: string) => void;
    textChangeHandler: (str: string) => void;
}

export const ChatBox: React.FC<ChatBoxProps> = ({ submitMessageHandler, textChangeHandler }: ChatBoxProps) => {
    const [value, setValue] = useState('');

    const changeHandler = (str: string) => {
        setValue(str);
        textChangeHandler(str);
    };

    const onPress = (str: string) => {
        submitMessageHandler(str);
        setValue('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <InputPrompt
                    value={value}
                    changeHandler={(str) => changeHandler(str)}
                />
            </View>
            <View style={styles.buttonContainer}>
                <SendButton
                    canSend={value.length > 0}
                    sendMessage={() => onPress(value)}
                />
            </View>
        </View>
    );
};

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 51,
        width: 345
    },
    inputContainer: {
        borderWidth: 0,
        borderRadius: 8,
        paddingHorizontal: 10,
        width: 291
    },
    buttonContainer: {
        marginLeft: 10,
        width: 54
    },
});

