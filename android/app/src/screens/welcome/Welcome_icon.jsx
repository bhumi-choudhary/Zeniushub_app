import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Animated, StatusBar, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const Welcome_icon = () => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const navigate = useNavigation()
    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1500,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);
    const timer = setTimeout(() => {
        navigate.replace('Wel')
    }, 3000);
    // Responsive size calculations
    const logoSize = width * 0.4; // 40% of screen width
    const paddingSize = width * 0.1; // responsive padding
    const circleSize = width * 1.6; // background circle

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#FF7F00" />

            {/* Soft background shape */}

            <View
                style={[
                    styles.backgroundCircle,
                    {
                        width: circleSize,
                        height: circleSize,
                        borderRadius: circleSize / 2,
                        top: -height * 0.4,
                        left: -width * 0.3,
                    },
                ]}
            />

            {/* Animated Logo Container */}
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                        padding: paddingSize,
                    },
                ]}
            >
                <Image
                    source={require('../../assest/images/logo.png')}
                    style={{ width: logoSize, height: logoSize }}
                    resizeMode="contain"
                />
            </Animated.View>
        </SafeAreaView>
    );
};

export default Welcome_icon;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FF7F00',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backgroundCircle: {
        position: 'absolute',
        backgroundColor: '#fff',
        opacity: 0.12,
    },
    logoContainer: {
        backgroundColor: '#fff',
        borderRadius: 200,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
    },
});
