import { useState } from "react";
import { StyleSheet, TextInput, useColorScheme, View } from "react-native";

export interface InputPromptProps {
    value: string;
    changeHandler: (str: string) => void;
}

export const InputPrompt = ({ value, changeHandler }: InputPromptProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const [inputHeight, setInputHeight] = useState(40); // default min height
    const colorScheme = useColorScheme();

    return (
        <View
            style={[
                styles.viewWrapper,
                { borderColor: isFocused ? "#40C4FF" : colorScheme === 'dark' ? '#8688A1' : '#D0D1DB' }
            ]}
        >
            <TextInput
                placeholder="Type your message here..."
                style={[
                    styles.textInput,
                    { color: colorScheme === 'dark' ? '#FFFFFF' : '#2C2D3A', height: Math.max(40, inputHeight) }
                ]}
                placeholderTextColor="#888"
                multiline={true}
                value={value}
                onChangeText={changeHandler}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onContentSizeChange={e => setInputHeight(e.nativeEvent.contentSize.height)}
            />
        </View>
    );
};



export const styles = StyleSheet.create({
    viewWrapper: {
        width: '100%',
        minHeight: 40,
        alignItems: 'center',
        borderColor: '#D0D1DB',
        borderWidth: 1,
        borderRadius: 8,
        flexDirection: 'row',
        paddingVertical: 4,
    },
    textInput: {
        width: '100%',
        paddingHorizontal: 10,
        fontSize: 16,
        lineHeight: 19,
        color: '#2C2D3A',
        fontFamily: 'Roboto',
        paddingVertical: 6,
    },
});