import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Video from 'react-native-video';
import { PrimaryButton } from '../components/PrimaryButton';

interface Props {
    navigation: any;
}


const GetStartedScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <View style={gsStyles.container}>
            <Video
                source={{ uri: 'https://www.pexels.com/download/video/6998091/' }}
                style={gsStyles.video}
                muted
                repeat
                resizeMode="contain"
                rate={1.0}
            />
            <View style={gsStyles.overlay}>
                <Text style={gsStyles.title}>Your Health,
                    <Text style={{ fontWeight: '800' }}> Our Priority</Text>
                </Text>
                <Text style={gsStyles.subtitle}>
                    Book appointments, connect with doctors, and manage your medical journey easily.
                </Text>
            <PrimaryButton
                    title="Get Started"
                    onPress={() => navigation.navigate('LoginScreen')}
                    style={{ marginTop: 20 }}
                />
            </View>
        </View>
    );
};


export default GetStartedScreen;


const { width, height } = Dimensions.get('window');


const gsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
    },
    video: {
        width,
        height,
        position: 'absolute',
        top: 0,
        left: 0,
    },
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingHorizontal: 26,
        paddingBottom: 60,
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
    },
    title: {
        color: '#fff',
        fontSize: 34,
        fontWeight: '700',
        marginBottom: 12,
    },
    subtitle: {
        color: '#e2e8f0',
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 20,
        maxWidth: '90%',
    },
});