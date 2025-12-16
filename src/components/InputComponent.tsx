import React from 'react';
import { View, Text, TextInput, StyleSheet, StyleProp, ViewStyle } from 'react-native';

interface InputComponentProps {
    label?: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    secureTextEntry?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const InputComponent: React.FC<InputComponentProps> = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    style,
}) => {
    return (
        <View style={style}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={styles.inputContainer}>
                <TextInput
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                    style={styles.input}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 5,
        color: '#0f172a',
    },
    inputContainer: {
        backgroundColor: '#f1f5f9',
        borderRadius: 10,
        marginBottom: 15,
        paddingHorizontal: 12,
        height: 50,
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
});
