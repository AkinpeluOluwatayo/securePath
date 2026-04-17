import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
// 1. Import your shared CustomButton and the auth hook
import CustomButton from '../../src/shared/components/button';
import { useAuthMutations } from '../../src/modules/auth/services/useAuth';

export default function ForgotPassword() {
    const router = useRouter();
    const [email, setEmail] = useState('');

    // 2. Get the forgotPassword mutation from your service
    const { forgotPassword } = useAuthMutations();

    const handleResetRequest = () => {
        if (!email || !email.includes('@')) {
            Alert.alert("Invalid Email", "Please enter a valid email address to receive reset instructions.");
            return;
        }

        // 3. Execute the mutation via TanStack + Axios
        forgotPassword.mutate(email, {
            onSuccess: () => {
                Alert.alert(
                    "Check Your Inbox",
                    `We've sent a password reset link to ${email}`,
                    [{ text: "OK", onPress: () => router.replace('/login') }]
                );
            },
            onError: (error) => {
                const errorMessage = error.response?.data?.message || "Something went wrong. Please try again later.";
                Alert.alert("Error", errorMessage);
            }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Back Button */}
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#64748B" />
            </TouchableOpacity>

            <View style={styles.content}>
                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.headerTitle}>Forgot Password?</Text>
                    <Text style={styles.headerSubtitle}>
                        Don't worry! It happens. Please enter the email address associated with your account.
                    </Text>
                </View>

                {/* Input Section */}
                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email Address</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="mail-outline" size={20} color="#94A3B8" />
                            <TextInput
                                placeholder="your.email@example.com"
                                style={styles.input}
                                placeholderTextColor="#94A3B8"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                                editable={!forgotPassword.isPending} // Disable input while sending
                            />
                        </View>
                    </View>

                    {/* 4. Action Button synced with TanStack state */}
                    <CustomButton
                        title={forgotPassword.isPending ? "" : "SEND RESET LINK"}
                        onPress={handleResetRequest}
                        disabled={forgotPassword.isPending}
                        color="#27AE60"
                        style={{ marginTop: 10, opacity: forgotPassword.isPending ? 0.7 : 1 }}
                    >
                        {forgotPassword.isPending && <ActivityIndicator color="#fff" />}
                    </CustomButton>
                </View>

                {/* Footer */}
                <TouchableOpacity
                    style={styles.footer}
                    onPress={() => router.push('/login')}
                >
                    <Text style={styles.footerText}>
                        Remember your password? <Text style={styles.footerLink}>LOGIN</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    backBtn: {
        margin: 20,
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9'
    },
    content: { paddingHorizontal: 30, flex: 1 },
    headerSection: { marginTop: 20, marginBottom: 40 },
    headerTitle: { fontSize: 32, fontWeight: '800', color: '#0F172A' },
    headerSubtitle: { fontSize: 16, color: '#64748B', marginTop: 12, lineHeight: 24 },

    form: { flex: 1 },
    inputGroup: { marginBottom: 30 },
    label: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 10 },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        height: 65,
        borderRadius: 20,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9'
    },
    input: { flex: 1, marginLeft: 15, fontSize: 16, color: '#1E293B', fontWeight: '500' },

    footer: { marginBottom: 40, alignItems: 'center' },
    footerText: { color: '#64748B', fontWeight: '600', fontSize: 14 },
    footerLink: { color: '#27AE60', fontWeight: '800' }
});