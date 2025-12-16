import React, { useState } from 'react';
import { TouchableOpacity, ImageBackground, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { InputComponent } from '../components/InputComponent';
import { PrimaryButton } from '../components/PrimaryButton';
import { LoginDoctor } from '../services/thunks/auth';
import { useDispatch } from '../services/store/store';
import Toast from "react-native-toast-message";
import { RootState } from '../services/store/store';
import { useSelector } from '../services/store/store';
interface Props {
    navigation: any;
}

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useDispatch();
    const [cnic, setCnic] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);



    const handleLogin = () => {
        setLoading(true);
      let  loginObj={
            cnic:cnic,
            password:password
        }
        dispatch(LoginDoctor(loginObj, async (response: any) => {
            console.log("responseData", response);
            if (response.status === 200) {
                Toast.show({
                    type: 'customSuccess',
                    text1: "Login Successful",
                    text2: "Welcome back!",
                    position: "bottom",
                    visibilityTime: 3000,
                    bottomOffset: 40,
                });
            }
            else {
                Toast.show({
                   type: 'customError',
                   text1: "Login Failed",
                   text2: response?.data?.message || "Something went wrong",
                   position: "bottom",
                   visibilityTime: 3000,
                   bottomOffset: 40,
                });
            }
            setLoading(false);
        }));
    };


    return (
        <ImageBackground
            source={{ uri: 'https://cdn.pixabay.com/photo/2016/11/29/05/08/blur-1860093_1280.jpg' }}
            style={styles.background}
        >
            <Text style={styles.title}>Welcome Back Doctor</Text>
            <Text style={styles.subtitle}>Login to continue</Text>

            <InputComponent
                placeholder="CNIC"
                value={cnic}
                onChangeText={setCnic}
                label='CNIC'
                
            />

            <InputComponent
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                label='Password'
            />

            <PrimaryButton title="Login" onPress={handleLogin} loading={loading} />

            <TouchableOpacity onPress={() => navigation.navigate("SignupScreen")}>
                <Text style={styles.switchText}>Don't have an account? Sign Up</Text>
            </TouchableOpacity>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: { flex: 1, padding: wp(5), justifyContent: "center" },
    title: { fontSize: wp(8), fontWeight: "700", textAlign: "center" },
    subtitle: { fontSize: wp(4), textAlign: "center", marginBottom: hp(4) },
    switchText: { textAlign: "center", marginTop: 20 },
});
