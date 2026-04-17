import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
// Import your shared CustomButton
import CustomButton from '../../src/shared/components/button';
// 1. Import the mutation hook
import { useAuthMutations } from '../../src/modules/auth/services/useAuth';

export default function SignUp() {
    const router = useRouter();

    // 2. Local state for form inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // 3. Get the register mutation from your service
    const { register } = useAuthMutations();

    const handleSignUp = () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // 4. Execute the registration mutation
        register.mutate(
            { email, password },
            {
                onSuccess: () => {
                    Alert.alert(
                        'Success',
                        'Account created successfully!',
                        [{ text: 'OK', onPress: () => router.replace('/login') }]
                    );
                },
                onError: (error) => {
                    const errorMessage = error.response?.data?.message || 'Could not create account. Please try again.';
                    Alert.alert('Registration Failed', errorMessage);
                },
            }
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <View style={styles.backButtonCircle}>
                    <Ionicons name="arrow-back" size={24} color="#64748b" />
                </View>
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={styles.header}>Create Account</Text>
                <Text style={styles.subHeader}>Sign up to get started</Text>

                <View style={styles.form}>
                    <Text style={styles.inputLabel}>Email Address</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="mail-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                        <TextInput
                            placeholder="your.email@example.com"
                            style={styles.input}
                            placeholderTextColor="#94a3b8"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Enter your password"
                            style={styles.input}
                            secureTextEntry
                            placeholderTextColor="#94a3b8"
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    {/* 5. CustomButton synced with TanStack loading state */}
                    <CustomButton
                        title={register.isPending ? "" : "CONTINUE"}
                        onPress={handleSignUp}
                        disabled={register.isPending}
                        style={{ marginTop: 40, opacity: register.isPending ? 0.7 : 1 }}
                        color="#27AE60"
                    >
                        {register.isPending && <ActivityIndicator color="#fff" />}
                    </CustomButton>
                </View>

                {/* Footer Link */}
                <TouchableOpacity onPress={() => router.push('/login')} style={styles.linkContainer}>
                    <Text style={styles.linkText}>
                        Already have an account? <Text style={styles.linkBold}>LOGIN</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    backButton: {
        marginLeft: 25,
        marginTop: 20,
    },
    backButtonCircle: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: { flex: 1, paddingHorizontal: 30, paddingTop: 40 },
    header: { fontSize: 30, fontWeight: '900', color: '#0f172a' },
    subHeader: { fontSize: 16, color: '#64748b', marginTop: 8, fontWeight: '600' },
    form: { marginTop: 40 },
    inputLabel: { fontSize: 13, fontWeight: '800', color: '#334155', marginBottom: 8, marginTop: 20 },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        paddingHorizontal: 15,
        height: 60,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#f1f5f9'
    },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, fontSize: 15, color: '#1e293b', fontWeight: '500' },
    linkContainer: { position: 'absolute', bottom: 40, alignSelf: 'center' },
    linkText: { color: '#64748b', fontSize: 14, fontWeight: '600' },
    linkBold: { color: '#27AE60', fontWeight: '800' }
});