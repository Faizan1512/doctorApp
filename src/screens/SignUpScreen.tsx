import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { InputComponent } from '../components/InputComponent';
import { PrimaryButton } from '../components/PrimaryButton';
import { useDispatch } from '../services/store/store';
import { registerPatient } from '../services/thunks/auth';
import Toast from 'react-native-toast-message';
interface Props {
    navigation: any;
}

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');
    const [gender, setGender] = useState('');
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const signUp = () => {
        setLoading(true);
        const signUpObj = {
            email: email,
            password: password,
            phone: phone,
            age: age,
            gender: "male",
            name: name,
            address: "123 Main Street, City",
        };
        dispatch(registerPatient(signUpObj, async (response: any) => {
            console.log("responseData", response);
            if (response.status === 201) {
                Toast.show({
                    type: 'customSuccess',
                    text1: "Signup Successful",
                    text2: "Please login to continue",
                    position: "bottom",
                    visibilityTime: 3000,
                    bottomOffset: 40,
                });

                navigation.navigate("LoginScreen")
            } else {
                Toast.show({
                    type: 'customError',
                    text1: "Signup Failed",
                    text2: response?.data?.message || "Something went wrong",
                    position: "bottom",
                    visibilityTime: 3000,
                    bottomOffset: 40,
                });
            }
            setLoading(false); // must be last
        }));
    };


    return (
        <ImageBackground
            source={{ uri: 'https://cdn.pixabay.com/photo/2016/11/29/05/08/blur-1860093_1280.jpg' }}
            style={styles.background}
        >
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>

            <InputComponent
                label="Full Name"
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
            />
            <InputComponent
                label="PMC Registration Number"
                placeholder="Enter your age"
                value={age}
                onChangeText={setAge}
            />
            <InputComponent
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
            />

            <InputComponent
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <InputComponent
                label="Phone Number"
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
            />



            {/* <InputComponent
                label="Address"
                placeholder="Enter your address"
                value={address}
                onChangeText={setAddress}
            />

            <InputComponent
                label="Gender"
                placeholder="Male / Female "
                value={gender}
                onChangeText={setGender}
            /> */}

            <PrimaryButton title="Sign Up" onPress={signUp} loading={loading} />

            <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
                <Text style={styles.switchText}>Already have an account? Login</Text>
            </TouchableOpacity>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        padding: wp(5),
        justifyContent: 'center',
    },
    title: {
        fontSize: wp(8),
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: hp(1),
        color: '#0f172a'
    },
    subtitle: {
        fontSize: wp(4),
        textAlign: 'center',
        marginBottom: hp(3),
        color: 'gray'
    },
    switchText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: wp(3.8),
        fontWeight: '500',
        color: '#0f172a',
    },
});
