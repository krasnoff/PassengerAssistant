import { useState } from "react";
import { StyleSheet, TextInput, useColorScheme, View } from "react-native";

export interface InputPromptProps {
    value: string;
    changeHandler: (str: string) => void;
}

export const InputPrompt = (({ value, changeHandler }: InputPromptProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const colorScheme = useColorScheme();

    return (
        <View style={[
            styles.viewWrapper,
            { borderColor: isFocused ? "#40C4FF" : colorScheme === 'dark' ? '#8688A1' : '#D0D1DB' } // Blue when focused
        ]}>
            <TextInput
                placeholder="Type your message here..."
                style={[styles.textInput, { color: colorScheme === 'dark' ? '#FFFFFF' : '#2C2D3A' }]}
                placeholderTextColor="#888"
                multiline={true}
                value={value}
                onChangeText={changeHandler}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
        </View>
    );
});

export const styles = StyleSheet.create({
    viewWrapper: {
        width: '100%',
        height: 51,
        alignItems: 'center',
        borderColor: '#D0D1DB',
        borderWidth: 1,
        borderRadius: 8,
        flexDirection: 'row'
    },
    textInput: {
        width: '100%',
        paddingHorizontal: 10,
        fontSize: 16,
        lineHeight: 19,
        color: '#2C2D3A',
        fontFamily: 'Roboto'
    },
});