import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ToastAndroid,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const Login = () => {
    const [email, setEmail] = useState('');
    const [secretCode, setSecretCode] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [emailValid, setEmailValid] = useState(null);
    const [isCodeValid, setIsCodeValid] = useState(null);
    const navigation = useNavigation()
    // Email validation
    const handleEmailChange = (value) => {
        setEmail(value);
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        setEmailValid(valid);
    };

    // Secret Code validation
    const handleSecretChange = (value) => {
        setSecretCode(value);
        const valid = value.trim() === 'ZEN123';
        setIsCodeValid(valid);
    };

    // Handle Login
    const handleLogin = () => {
        if (!email || !password || !secretCode) {
            ToastAndroid.show('Please fill all fields!', ToastAndroid.SHORT);
        } else if (!emailValid) {
            ToastAndroid.show('Please enter a valid email!', ToastAndroid.SHORT);
        } else if (!isCodeValid) {
            ToastAndroid.show('Invalid Secret Code!', ToastAndroid.SHORT);
        } else {
            ToastAndroid.show('Login Successful !', ToastAndroid.SHORT);
        }
    };

    return (
        <LinearGradient colors={['#FF9B30', '#FF7F00']} style={styles.gradient}>
            <SafeAreaView style={styles.container}>
                <StatusBar backgroundColor="#FF7F00" barStyle="light-content" />

                <Text style={styles.header}>Hello</Text>
                <Text style={styles.subHeader}>Sign in!</Text>

                <View style={styles.card}>
                    {/* Email Field */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your email"
                                placeholderTextColor="#aaa"
                                value={email}
                                onChangeText={handleEmailChange}
                                keyboardType="email-address"
                            />
                            {email.length > 0 && (
                                emailValid ? (
                                    <AntDesign name="checkcircle" size={20} color="green" style={styles.iconRight} />
                                ) : (
                                    <AntDesign name="closecircle" size={20} color="red" style={styles.iconRight} />
                                )
                            )}
                        </View>
                    </View>

                    {/* Password Field */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your password"
                                placeholderTextColor="#aaa"
                                secureTextEntry={!showPass}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.iconRight}>
                                <Ionicons name={showPass ? 'eye' : 'eye-off'} size={20} color="#FF7F00" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Secret Code Field */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>Secret Code</Text>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter school code"
                                placeholderTextColor="#aaa"
                                value={secretCode}
                                onChangeText={handleSecretChange}
                            />
                            {secretCode.length > 0 && (
                                isCodeValid ? (
                                    <AntDesign name="checkcircle" size={20} color="green" style={styles.iconRight} />
                                ) : (
                                    <AntDesign name="closecircle" size={20} color="red" style={styles.iconRight} />
                                )
                            )}
                        </View>
                    </View>

                    {/* Forgot Password */}
                    <TouchableOpacity>
                        <Text style={styles.forgot}>Forgot password?</Text>
                    </TouchableOpacity>

                    {/* Login Button */}
                    <TouchableOpacity onPress={handleLogin} activeOpacity={0.8} onPressIn={() => navigation.navigate('Dashboard')}>
                        <LinearGradient colors={['#FFA733', '#FF7F00']} style={styles.button}>
                            <Text style={styles.buttonText}>SIGN IN</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default Login;

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 25,
    },
    header: {
        fontSize: 32,
        color: '#fff',
        fontWeight: '700',
        marginBottom: 5,
    },
    subHeader: {
        fontSize: 20,
        color: '#fff',
        marginBottom: 25,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingVertical: 30,
        paddingHorizontal: 20,
        shadowColor: '#FF7F00',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 10,
    },
    fieldContainer: {
        marginBottom: 20,
    },
    label: {
        color: '#FF7F00',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6,
    },
    inputWrapper: {
        position: 'relative',
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        fontSize: 15,
        color: '#000',
        paddingVertical: 6,
        paddingRight: 35,
    },
    iconRight: {
        position: 'absolute',
        right: 0,
        top: 10,
    },
    forgot: {
        textAlign: 'right',
        color: '#555',
        fontSize: 13,
        marginBottom: 25,
    },
    button: {
        borderRadius: 30,
        paddingVertical: 14,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
        letterSpacing: 1,
    },
});
