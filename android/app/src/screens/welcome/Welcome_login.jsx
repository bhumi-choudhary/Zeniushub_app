
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const Welcome_login = () => {
    const navigation = useNavigation()
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#FF7F00" barStyle="light-content" />

            {/* Top Wave Section */}
            <View style={styles.topSection}>
                <View style={styles.orangeWave} />
                <View style={styles.yellowWave} />

                {/* Your Orange Logo */}
                <Image
                    source={require('../../assest/images/loderlogo.png')} // 👈 replace with your logo
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>

            {/* Text Section */}
            <View style={styles.textContainer}>
                <Text style={styles.title}>Welcome Student</Text>
                <Text style={styles.subtitle}> To the Zeniushub  </Text>
            </View>

            {/* Button Section */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('login')} >
                <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default Welcome_login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    topSection: {
        height: height * 0.45,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFC107',
        borderBottomLeftRadius: 80,
        borderBottomRightRadius: 80,
        overflow: 'hidden',
    },
    orangeWave: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#feb063ff',
    },
    yellowWave: {
        position: 'absolute',
        bottom: -10,
        left: 0,
        width: width,
        height: height * 0.1,
        backgroundColor: '#FF7F00',
        borderTopLeftRadius: 100,
        borderTopRightRadius: 100,
    },
    logo: {
        width: width * 0.3,
        height: width * 0.3,
    },
    textContainer: {
        marginTop: height * 0.08,
        alignItems: 'center',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#fa6926ff',
    },
    subtitle: {
        fontSize: 14,
        color: '#555',
        marginTop: 8,
        textAlign: 'center',
        lineHeight: 20,
    },
    button: {
        backgroundColor: '#FF7F00',
        borderRadius: 25,
        paddingVertical: 14,
        paddingHorizontal: 80,
        alignSelf: 'center',
        position: 'absolute',
        bottom: height * 0.08,
        shadowColor: '#FF7F00',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 1,
    },
});
