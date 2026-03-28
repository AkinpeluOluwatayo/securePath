import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ImageBackground, Dimensions, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');


const localBackground = require('../src/assets/images/landing-bg.avif');

export default function SecurePathLanding() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Background Image - Local AVIF for instant loading */}
            <ImageBackground
                source={localBackground}
                style={styles.backgroundImage}
                resizeMode="cover"
            >
                {/* Gradient Overlay for Readability */}
                <LinearGradient
                    colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.85)']}
                    style={styles.gradient}
                >
                    <SafeAreaView style={styles.content}>

                        {/* Top Section - Logo & Branding */}
                        <View style={styles.brandWrapper}>
                            <View style={styles.logoOuterGlow}>
                                <View style={styles.logoCircle}>
                                    <Ionicons name="shield-checkmark" size={50} color="white" />
                                </View>
                            </View>

                            <Text style={styles.title}>SecurePath</Text>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>AGRICULTURAL LOGISTICS</Text>
                            </View>
                        </View>

                        {/* Middle Section - Value Proposition */}
                        <View style={styles.textWrapper}>
                            <Text style={styles.heroText}>Safe Routes for{'\n'}Agric Drivers</Text>
                            <Text style={styles.subHeroText}>
                                Real-time intelligence to navigate transit safely and avoid extortion.
                            </Text>
                        </View>

                        {/* Bottom Section - Action Buttons */}
                        <View style={styles.footer}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                style={styles.getStartedBtn}
                                onPress={() => router.push('/signup')}
                            >
                                <Text style={styles.btnText}>GET STARTED</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.loginBtn}
                                onPress={() => router.push('/login')}
                            >
                                <Text style={styles.loginText}>
                                    Already have an account? <Text style={styles.loginLink}>Login</Text>
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </SafeAreaView>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backgroundImage: {
        width: width,
        height: height,
    },
    gradient: {
        flex: 1,
        paddingHorizontal: 30,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    brandWrapper: {
        alignItems: 'center',
        marginTop: height * 0.08,
    },
    logoOuterGlow: {
        padding: 10,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    logoCircle: {
        width: 100,
        height: 100,
        backgroundColor: '#27AE60',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 15,
        shadowColor: '#27AE60',
        shadowOpacity: 0.5,
        shadowRadius: 20,
    },
    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#FFFFFF',
        marginTop: 15,
        letterSpacing: -1,
    },
    badge: {
        backgroundColor: 'rgba(39, 174, 96, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#27AE60',
        marginTop: 8,
    },
    badgeText: {
        color: '#27AE60',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1,
    },
    textWrapper: {
        width: '100%',
        alignItems: 'flex-start',
    },
    heroText: {
        fontSize: 42,
        fontWeight: '800',
        color: '#FFFFFF',
        lineHeight: 48,
    },
    subHeroText: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 15,
        lineHeight: 24,
        fontWeight: '500',
    },
    footer: {
        width: '100%',
        paddingBottom: 40,
    },
    getStartedBtn: {
        backgroundColor: '#27AE60',
        height: 65,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#27AE60',
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 8,
    },
    btnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 1,
    },
    loginBtn: {
        marginTop: 25,
        alignItems: 'center',
    },
    loginText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    loginLink: {
        color: '#27AE60',
        fontWeight: '800',
    },
});