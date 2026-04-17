import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../../src/shared/components/button';
// 1. Import the mutation hook
import { useAuthMutations } from '../../src/modules/auth/services/useAuth';

export default function Login() {
    const router = useRouter();

    // 2. Local state for form inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // 3. Get the login mutation from your service
    const { login } = useAuthMutations();

    const handleLogin = () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        // 4. Execute the mutation
        login.mutate(
            { email, password },
            {
                onSuccess: (data) => {
                    // Logic for saving token to store happens in the hook's onSuccess,
                    // but we handle navigation here.
                    router.replace('/(tabs)/home');
                },
                onError: (error) => {
                    // Axios errors usually hide in error.response.data
                    const errorMessage = error.response?.data?.message || 'Invalid email or password';
                    Alert.alert('Login Failed', errorMessage);
                },
            }
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#64748b" />
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={styles.header}>Welcome Back</Text>
                <Text style={styles.subHeader}>Login to continue your journey</Text>

                <View style={styles.form}>
                    <Text style={styles.inputLabel}>Email Address</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="mail-outline" size={20} color="#94a3b8" style={styles.inputIcon} />
                        <TextInput
                            placeholder="your.email@example.com"
                            style={styles.input}
                            placeholderTextColor="#94a3b8"
                            autoCapitalize="none"
                            keyboardType="email-address"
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

                    <TouchableOpacity onPress={() => router.push('/forgot-password')}>
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    {/* 5. Sync Button with TanStack loading state */}
                    <CustomButton
                        title={login.isPending ? "" : "CONTINUE"}
                        onPress={handleLogin}
                        disabled={login.isPending}
                        style={{ marginTop: 40, opacity: login.isPending ? 0.7 : 1 }}
                        color="#27AE60"
                    >
                        {login.isPending && <ActivityIndicator color="#fff" />}
                    </CustomButton>
                </View>

                <TouchableOpacity onPress={() => router.push('/signup')} style={styles.linkContainer}>
                    <Text style={styles.linkText}>
                        Don't have an account? <Text style={styles.linkBold}>SIGN UP</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    backButton: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center', marginLeft: 25, marginTop: 20 },
    content: { flex: 1, paddingHorizontal: 30, paddingTop: 40 },
    header: { fontSize: 30, fontWeight: '900', color: '#0f172a' },
    subHeader: { fontSize: 16, color: '#64748b', marginTop: 8, fontWeight: '600' },
    form: { marginTop: 40 },
    inputLabel: { fontSize: 13, fontWeight: '800', color: '#334155', marginBottom: 8, marginTop: 20 },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', paddingHorizontal: 15, height: 60, borderRadius: 18, borderWidth: 1, borderColor: '#f1f5f9' },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, fontSize: 15, color: '#1e293b', fontWeight: '500' },
    forgotText: { textAlign: 'right', color: '#2980B9', fontWeight: '700', marginTop: 15, fontSize: 13 },
    linkContainer: { position: 'absolute', bottom: 40, alignSelf: 'center' },
    linkText: { color: '#64748b', fontSize: 14, fontWeight: '600' },
    linkBold: { color: '#27AE60', fontWeight: '800' }
});